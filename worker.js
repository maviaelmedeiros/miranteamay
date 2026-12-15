const DB_KEY = "mirante_amay_master_db_v1";

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}

function dataUrlToBuffer(dataUrl) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  const contentType = match[1];
  const base64 = match[2];
  const binStr = atob(base64);
  const len = binStr.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
  const extMap = {
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "application/pdf": "pdf"
  };
  return { bytes, contentType, ext: extMap[contentType] || "bin" };
}

async function offloadDataUrlsToR2(node, env) {
  if (!env.R2_BUCKET || !node) return node;
  if (typeof node === "string") {
    if (node.startsWith("data:") && node.length > 2048) {
      const parsed = dataUrlToBuffer(node);
      if (parsed) {
        const key = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${parsed.ext}`;
        await env.R2_BUCKET.put(key, parsed.bytes, {
          httpMetadata: { contentType: parsed.contentType }
        });
        return `/api/file/${key}`;
      }
    }
    return node;
  }
  if (Array.isArray(node)) {
    for (let i = 0; i < node.length; i++) {
      node[i] = await offloadDataUrlsToR2(node[i], env);
    }
    return node;
  }
  if (typeof node === "object") {
    for (const k of Object.keys(node)) {
      node[k] = await offloadDataUrlsToR2(node[k], env);
    }
  }
  return node;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    // 1. Upload direto de arquivo (Imagem ou PDF) para o R2
    if (path === "/api/upload" && request.method === "POST") {
      if (!env.R2_BUCKET) return jsonResponse({ error: "R2_BUCKET não configurado" }, 500);
      try {
        const ct = request.headers.get("content-type") || "";
        if (ct.includes("multipart/form-data")) {
          const form = await request.formData();
          const file = form.get("file");
          if (!file || typeof file === "string") return jsonResponse({ error: "Arquivo ausente" }, 400);
          const origName = file.name || "arquivo.bin";
          const ext = origName.includes(".") ? origName.split(".").pop().toLowerCase() : "bin";
          const key = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${ext}`;
          await env.R2_BUCKET.put(key, await file.arrayBuffer(), {
            httpMetadata: { contentType: file.type || "application/octet-stream" }
          });
          return jsonResponse({ ok: true, key, url: `/api/file/${key}` });
        } else {
          const body = await request.json();
          const parsed = dataUrlToBuffer(body.dataUrl || "");
          if (!parsed) return jsonResponse({ error: "DataURL inválido" }, 400);
          const key = `${Date.now()}_${Math.random().toString(36).slice(2, 9)}.${parsed.ext}`;
          await env.R2_BUCKET.put(key, parsed.bytes, {
            httpMetadata: { contentType: parsed.contentType }
          });
          return jsonResponse({ ok: true, key, url: `/api/file/${key}` });
        }
      } catch (err) {
        return jsonResponse({ error: err.message }, 500);
      }
    }

    // 2. Leitura de arquivo armazenado no R2
    if (path.startsWith("/api/file/") && request.method === "GET") {
      if (!env.R2_BUCKET) return new Response("R2 não configurado", { status: 500 });
      const key = decodeURIComponent(path.replace("/api/file/", ""));
      const obj = await env.R2_BUCKET.get(key);
      if (!obj) return new Response("Arquivo não encontrado", { status: 404 });
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("etag", obj.httpEtag);
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      headers.set("Access-Control-Allow-Origin", "*");
      return new Response(obj.body, { headers });
    }

    // 3. Sincronização do Banco JSON no KV (extraindo mídias Base64 para o R2)
    if (path === "/api/sync") {
      if (!env.MIRANTE_KV) return jsonResponse({ error: "MIRANTE_KV não configurado" }, 500);

      if (request.method === "GET") {
        const raw = await env.MIRANTE_KV.get(DB_KEY);
        if (!raw) return jsonResponse({ empty: true, updatedAt: 0 });
        return new Response(raw, {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Access-Control-Allow-Origin": "*"
          }
        });
      }

      if (request.method === "POST") {
        try {
          const payload = await request.json();
          if (!payload || !payload.db) return jsonResponse({ error: "Payload inválido" }, 400);

          const cleanDb = await offloadDataUrlsToR2(payload.db, env);
          const updatedAt = Number(payload.updatedAt) || Date.now();
          const record = {
            updatedAt,
            updatedBy: payload.updatedBy || "system",
            db: cleanDb
          };

          await env.MIRANTE_KV.put(DB_KEY, JSON.stringify(record));
          return jsonResponse({ ok: true, updatedAt, db: cleanDb });
        } catch (err) {
          return jsonResponse({ error: err.message }, 500);
        }
      }
    }

    // Fallback para assets estáticos do projeto (Workers Assets / Pages)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not Found", { status: 404 });
  }
};
