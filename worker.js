const DB_KEY = "mirante_amay_master_db_v1";

function jsonResponse(obj, status = 200, extra = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extra }
  });
}

/* ===== Sessão: cookie HttpOnly assinado no servidor ===== */
const COOKIE = "amay_srv";
const DIAS = 180;

async function segredo(env) {
  let s = await env.MIRANTE_KV.get("session_secret");
  if (!s) {
    s = crypto.randomUUID() + crypto.randomUUID();
    await env.MIRANTE_KV.put("session_secret", s);
  }
  return s;
}

async function assinar(env, texto) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(await segredo(env)),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(texto));
  return [...new Uint8Array(sig)].map(x => x.toString(16).padStart(2, "0")).join("");
}

async function cookieSessao(env, user) {
  // a marca da senha permite derrubar sessões antigas quando ela muda
  const marca = await assinar(env, `senha|${user.senha}`);
  const base = `${encodeURIComponent(user.login)}|${Date.now() + DIAS * 86400000}|${marca}`;
  const sig = await assinar(env, base);
  return `${COOKIE}=${base}|${sig}; Path=/; Max-Age=${DIAS * 86400}; HttpOnly; Secure; SameSite=Strict`;
}

async function lerRegistro(env) {
  const raw = await env.MIRANTE_KV.get(DB_KEY);
  return raw ? JSON.parse(raw) : null;
}

const ativo = u => u && u.ativo !== false && u.senha;

async function usuarioDaSessao(request, env, registro) {
  const m = (request.headers.get("Cookie") || "").match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
  if (!m || !registro) return null;
  const [login, exp, marca, sig] = m[1].split("|");
  if (!sig || Number(exp) < Date.now()) return null;
  if (sig !== await assinar(env, `${login}|${exp}|${marca}`)) return null;
  const user = (registro.db.usuarios || []).find(u => ativo(u) && encodeURIComponent(u.login) === login);
  if (!user) return null;
  if (marca === await assinar(env, `senha|${user.senha}`)) return user;
  // O KV pode devolver a senha antiga por cerca de 1 minuto: tolera sessões recém-criadas
  const idade = Date.now() - (Number(exp) - DIAS * 86400000);
  return idade < 180000 ? user : null;
}

const podeGravar = u => u.role === "admin" || !!(u.poderes && (u.poderes.criar || u.poderes.editar || u.poderes.excluir));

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

    // Arquivos internos do projeto não são páginas do site
    if (/^\/(worker\.js|wrangler\.jsonc?|functions\/|LEIA-ME|\.)|\.json$/i.test(path) && path !== "/manifest.json") {
      return new Response("Not Found", { status: 404 });
    }

    let registro = null;
    let user = null;
    if (path.startsWith("/api/")) {
      if (!env.MIRANTE_KV) return jsonResponse({ error: "MIRANTE_KV não configurado" }, 500);
      registro = await lerRegistro(env);

      if (path === "/api/login" && request.method === "POST") {
        const { login = "", senha = "" } = await request.json().catch(() => ({}));
        if (!registro) return jsonResponse({ ok: true, empty: true });
        const achado = (registro.db.usuarios || []).find(u =>
          ativo(u) && u.login.toLowerCase() === String(login).trim().toLowerCase() && u.senha === senha);
        if (!achado) return jsonResponse({ error: "Usuário ou senha inválidos" }, 401);
        return jsonResponse({ ok: true, updatedAt: registro.updatedAt, db: registro.db }, 200,
          { "Set-Cookie": await cookieSessao(env, achado) });
      }
      if (path === "/api/logout") {
        return jsonResponse({ ok: true }, 200,
          { "Set-Cookie": `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict` });
      }

      user = await usuarioDaSessao(request, env, registro);
      // Banco vazio: permite apenas a primeira carga
      const primeiraCarga = !registro && path === "/api/sync";
      if (!user && !primeiraCarga) return jsonResponse({ error: "Não autorizado" }, 401);
      if (request.method === "POST" && user && !podeGravar(user)) return jsonResponse({ error: "Sem permissão" }, 403);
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
      headers.set("Cache-Control", "private, max-age=31536000, immutable");
      return new Response(obj.body, { headers });
    }

    // 3. Sincronização do Banco JSON no KV (extraindo mídias Base64 para o R2)
    if (path === "/api/sync") {
      if (!env.MIRANTE_KV) return jsonResponse({ error: "MIRANTE_KV não configurado" }, 500);

      if (request.method === "GET") {
        return jsonResponse(registro || { empty: true, updatedAt: 0 });
      }

      if (request.method === "POST") {
        try {
          const payload = await request.json();
          if (!payload || !payload.db) return jsonResponse({ error: "Payload inválido" }, 400);

          // Só administrador altera usuários; os demais mudam apenas a própria senha
          if (user && user.role !== "admin") {
            const enviado = (payload.db.usuarios || []).find(u => u.login === user.login);
            payload.db.usuarios = registro.db.usuarios.map(u =>
              u.login === user.login && enviado && enviado.senha
                ? { ...u, senha: enviado.senha, primeiroAcesso: enviado.primeiroAcesso }
                : u);
          }

          const cleanDb = await offloadDataUrlsToR2(payload.db, env);
          const updatedAt = Number(payload.updatedAt) || Date.now();
          const record = {
            updatedAt,
            updatedBy: payload.updatedBy || "system",
            db: cleanDb
          };

          await env.MIRANTE_KV.put(DB_KEY, JSON.stringify(record));
          const eu = user && (cleanDb.usuarios || []).find(u => ativo(u) && u.login === user.login);
          return jsonResponse({ ok: true, updatedAt, db: cleanDb }, 200,
            eu ? { "Set-Cookie": await cookieSessao(env, eu) } : {});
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
