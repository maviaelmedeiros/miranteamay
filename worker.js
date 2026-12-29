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

// Dígito verificador da chave de acesso (evita pagar por consulta digitada errada)
function chaveValida(ch) {
  if (!/^\d{44}$/.test(ch)) return false;
  let soma = 0;
  for (let i = 42, peso = 2; i >= 0; i--, peso = peso === 9 ? 2 : peso + 1) soma += Number(ch[i]) * peso;
  const resto = soma % 11;
  return Number(ch[43]) === (resto < 2 ? 0 : 11 - resto);
}

const base64Bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));

// Número vindo como 12.5 ou "1.234,56"
const numeroBR = v => typeof v === "number" ? v : Number(String(v ?? "").replace(/[^\d,.-]/g, "").replace(/\.(?=.*,)/g, "").replace(",", ".")) || 0;

// Busca o cupom (NFC-e) na Infosimples. O CPF e o nome do consumidor são descartados.
async function buscarNFCe(env, chave) {
  const arquivo = `nfce_${chave}.json`;
  const guardado = env.R2_BUCKET ? await env.R2_BUCKET.get(arquivo) : null;
  const cnpjDaChave = chave.slice(6, 20);
  if (guardado) {
    const salva = JSON.parse(await new Response(guardado.body).text());
    // Guardado de outra loja é descartado e consultado de novo
    if (salva.cnpj === cnpjDaChave) return jsonResponse({ ok: true, nota: salva });
  }
  if (!env.INFOSIMPLES_TOKEN) return jsonResponse({ error: "Falta cadastrar o segredo INFOSIMPLES_TOKEN no Cloudflare.", parar: true }, 500);

  const r = await fetch("https://api.infosimples.com/api/v2/consultas/sefaz/nfce", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ token: env.INFOSIMPLES_TOKEN, nfce: chave })
  });
  const resposta = await r.json().catch(() => null);
  if (!resposta) return jsonResponse({ error: `A Infosimples respondeu ${r.status} sem dados.` }, 502);
  const soDigitos = v => String(v || "").replace(/\D/g, "");
  const lista = [].concat(resposta.data || []);
  const d = lista.find(x => soDigitos(x?.informacoes_nota?.chave_acesso) === chave) || lista[0];
  if (resposta.code !== 200 || !d) {
    const detalhe = [resposta.code_message, ...[].concat(resposta.errors || [])].filter(Boolean).join(" ");
    // 601 a 603: problema de token ou de conta, não adianta continuar
    return jsonResponse({ error: `Infosimples ${resposta.code || r.status}: ${detalhe}`, parar: [601, 602, 603].includes(resposta.code) }, 502);
  }

  const info = d.informacoes_nota || {}, emit = d.emitente || {};
  // Só grava se a resposta for da mesma nota pedida
  const chaveVeio = soDigitos(info.chave_acesso), cnpjVeio = soDigitos(emit.cnpj).padStart(14, "0");
  if ((chaveVeio && chaveVeio !== chave) || cnpjVeio !== cnpjDaChave) {
    return jsonResponse({ error: `A Infosimples devolveu dados de outra nota (CNPJ ${cnpjVeio || "ausente"}). Nada foi gravado.`, parar: true }, 502);
  }
  const campo = (o, nome) => numeroBR(o["normalizado_" + nome] ?? o[nome]);
  // A chave diz o mês de emissão: só aceita uma data que bata com ele
  const mesAno = `/${chave.slice(4, 6)}/20${chave.slice(2, 4)}`;
  const datas = [info.data_emissao, info.data_hora_emissao, ...(JSON.stringify(d).match(/\d{2}\\?\/\d{2}\\?\/\d{4}( \d{2}:\d{2}(:\d{2})?)?/g) || [])]
    .map(v => String(v || "").replace(/\\/g, ""));
  const confere = datas.find(v => v.slice(2, 10) === mesAno);
  const emissao = confere || String(info.data_emissao || "");
  const br = emissao.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  const nota = {
    empresa: emit.nome_razao_social || emit.nome || "",
    cnpj: cnpjVeio,
    endereco: typeof emit.endereco === "string" ? emit.endereco : "",
    data: br ? `${br[3]}-${br[2]}-${br[1]}` : emissao.slice(0, 10),
    protocolo: String(info.protocolo_autorizacao || "").split(" ")[0] || "consulta SEFAZ",
    situacao: d.cancelada === true || d.cancelada === "true" ? "Cancelada" : confere ? "" : "Data a conferir com o cupom",
    total: campo(d, "valor_a_pagar") || campo(d, "valor_total"),
    produtos: campo(d, "valor_total"),
    desconto: campo(d, "valor_desconto"),
    itens: [].concat(d.produtos || []).map(p => [p.nome || p.descricao || "", campo(p, "quantidade") || 1, p.unidade || "UN", campo(p, "valor_unitario"), campo(p, "valor_total_produto"), "", String(p.codigo || "")]),
    emissao,
    pagamentos: [].concat(d.formas_pagamento || []).map(f => [String(f.forma || f.descricao || ""), campo(f, "valor_pago") || campo(f, "valor")]),
    fonte: "sefaz"
  };
  consertarItens(nota);
  if (!nota.empresa || !nota.itens.length) return jsonResponse({ error: "A consulta voltou sem os itens do cupom." }, 502);
  if (env.R2_BUCKET) await env.R2_BUCKET.put(arquivo, JSON.stringify(nota), { httpMetadata: { contentType: "application/json" } });
  return jsonResponse({ ok: true, nota });
}

// No RN o total de cada item chega com o desconto da nota: recalcula por quantidade x preço
function consertarItens(nota) {
  const c = v => Math.round(v * 100) / 100, it = nota.itens || [], desc = nota.desconto || 0;
  if (!it.length || !(desc < nota.produtos - 0.01) || !it.every(i => Math.abs(i[4] - desc) < 0.005)) return nota;
  if (Math.abs(it.reduce((t, i) => t + c(i[1] * i[3]), 0) - nota.produtos) > 0.05) return nota;
  it.forEach(i => { i[4] = c(i[1] * i[3]); });
  if (desc > 0 && Math.abs(nota.total - nota.produtos) < 0.05) nota.total = c(nota.produtos - desc);
  return nota;
}

// Cupom SAT (CF-e) do Ceará pela Infosimples. CPF e nome do consumidor são descartados.
async function buscarCFeCE(env, chave) {
  const arquivo = `cfe_${chave}.json`;
  const guardado = env.R2_BUCKET ? await env.R2_BUCKET.get(arquivo) : null;
  if (guardado) return jsonResponse({ ok: true, nota: consertarItens(JSON.parse(await new Response(guardado.body).text())) });
  if (!env.INFOSIMPLES_TOKEN) return jsonResponse({ error: "Falta cadastrar o segredo INFOSIMPLES_TOKEN no Cloudflare.", parar: true }, 500);

  const r = await fetch("https://api.infosimples.com/api/v2/consultas/sefaz/ce/cfe", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ token: env.INFOSIMPLES_TOKEN, chave })
  });
  const resposta = await r.json().catch(() => null);
  if (!resposta) return jsonResponse({ error: `A Infosimples respondeu ${r.status} sem dados.` }, 502);
  const d = [].concat(resposta.data || [])[0];
  if (resposta.code !== 200 || !d) {
    const detalhe = [resposta.code_message, ...[].concat(resposta.errors || [])].filter(Boolean).join(" ");
    return jsonResponse({ error: `Infosimples ${resposta.code || r.status}: ${detalhe}`, parar: [601, 602, 603].includes(resposta.code) }, 502);
  }

  const soDigitos = v => String(v || "").replace(/\D/g, "");
  const emit = d.emitente || {}, chaveVeio = soDigitos(d.chave_acesso), cnpj = soDigitos(emit.cnpj).padStart(14, "0");
  if ((chaveVeio && chaveVeio !== chave) || cnpj !== chave.slice(6, 20)) {
    return jsonResponse({ error: "A Infosimples devolveu dados de outra nota. Nada foi gravado.", parar: true }, 502);
  }
  const campo = (o, nome) => numeroBR(o["normalizado_" + nome] ?? o[nome]);
  const emissao = String(d.data_hora_emissao || "");
  const br = emissao.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  const data = br ? `${br[3]}-${br[2]}-${br[1]}` : emissao.slice(0, 10);
  const serie = soDigitos(d.sat_numero_serie);
  const nota = {
    empresa: emit.nome_razao_social || "", cnpj, ie: soDigitos(emit.inscricao_estadual),
    endereco: [emit.endereco, emit.bairro].filter(Boolean).join(", "), cidade: emit.municipio || "", uf: "CE",
    data, emissao, extrato: String(d.numero_cfe || ""), sat: serie, protocolo: "SAT " + serie,
    situacao: data.slice(0, 7) === `20${chave.slice(2, 4)}-${chave.slice(4, 6)}` ? "" : "Data a conferir com o cupom",
    total: campo(d, "valor_total"), desconto: campo(d, "valor_desconto"),
    itens: [].concat(d.produtos || []).map(p => [p.descricao || "", campo(p, "quantidade") || 1, String(p.unidade || "UN").replace(/\d+$/, ""), campo(p, "valor_unitario"), Math.round(campo(p, "valor_total_item") * 100) / 100, "", String(p.codigo || "")]),
    pagamentos: [].concat(d.forma_pagamento || []).map(f => typeof f === "string" ? [f, 0] : [String(f.forma || f.descricao || f.meio || ""), numeroBR(f.valor_pago ?? f.valor)]),
    fonte: "sefaz"
  };
  // Descontos dados item a item não vêm na consulta: a diferença entra como desconto da nota
  nota.produtos = Math.round(nota.itens.reduce((t, i) => t + i[4], 0) * 100) / 100;
  if (!nota.desconto && nota.produtos - nota.total > 0.05) nota.desconto = Math.round((nota.produtos - nota.total) * 100) / 100;
  // Pagamento único sem valor informado é o total do cupom
  if (nota.pagamentos.length === 1 && !nota.pagamentos[0][1]) nota.pagamentos[0][1] = nota.total;
  if (!nota.empresa || !nota.itens.length) return jsonResponse({ error: "A consulta voltou sem os itens do cupom." }, 502);
  if (env.R2_BUCKET) await env.R2_BUCKET.put(arquivo, JSON.stringify(nota), { httpMetadata: { contentType: "application/json" } });
  return jsonResponse({ ok: true, nota });
}

// Busca a NF-e pela chave no Meu Danfe e guarda XML e DANFE no R2
async function buscarNFe(env, chave) {
  if (!chaveValida(chave)) return jsonResponse({ error: "Chave inválida. Confira os 44 dígitos." }, 400);
  if (chave.slice(20, 22) === "65") return buscarNFCe(env, chave);
  if (chave.slice(20, 22) === "59" && chave.startsWith("23")) return buscarCFeCE(env, chave);
  if (chave.slice(20, 22) !== "55") return jsonResponse({ error: "A chave não é de NF-e nem de NFC-e." }, 400);
  if (!env.R2_BUCKET) return jsonResponse({ error: "R2_BUCKET não configurado" }, 500);

  const nomeXml = `nfe_${chave}.xml`, nomePdf = `nfe_${chave}.pdf`;
  const guardado = await env.R2_BUCKET.get(nomeXml);
  let xml = guardado ? await new Response(guardado.body).text() : "";

  if (!env.MEUDANFE_KEY && !xml) return jsonResponse({ error: "Falta cadastrar o segredo MEUDANFE_KEY no Cloudflare." }, 500);
  const api = (caminho, method = "GET") =>
    fetch(`https://api.meudanfe.com.br/v2/fd/${caminho}`, { method, headers: { "Api-Key": env.MEUDANFE_KEY } });
  const conteudo = async r => {
    const t = (await r.text()).trim();
    if (t.startsWith("<")) return t;
    try { return JSON.parse(t).data || ""; } catch { return ""; }
  };

  if (!xml) {
    let status = "";
    for (let i = 0; i < 8; i++) {
      const r = await api(`add/${chave}`, "PUT");
      if (!r.ok) return jsonResponse({ error: `O serviço de consulta respondeu ${r.status}. Confira a chave da API e o saldo.` }, 502);
      status = (await r.json().catch(() => ({}))).status;
      if (status !== "WAITING" && status !== "SEARCHING") break;
      await new Promise(ok => setTimeout(ok, 1500));
    }
    if (status === "NOT_FOUND") return jsonResponse({ error: "Nota não encontrada na SEFAZ." }, 404);
    if (status !== "OK") return jsonResponse({ error: "A consulta não terminou. Tente de novo em um minuto." }, 504);
    xml = await conteudo(await api(`get/xml/${chave}`));
    if (xml && !xml.startsWith("<")) xml = new TextDecoder().decode(base64Bytes(xml));
    if (!xml.startsWith("<")) return jsonResponse({ error: "O serviço não devolveu o XML." }, 502);
    await env.R2_BUCKET.put(nomeXml, xml, { httpMetadata: { contentType: "application/xml" } });
  }

  let pdf = !!(await env.R2_BUCKET.get(nomePdf));
  if (!pdf && env.MEUDANFE_KEY) {
    try {
      const dados = await conteudo(await api(`get/da/${chave}`));
      const bytes = base64Bytes(dados);
      if (bytes.length) {
        await env.R2_BUCKET.put(nomePdf, bytes, { httpMetadata: { contentType: "application/pdf" } });
        pdf = true;
      }
    } catch { /* sem DANFE: o portal monta a nota a partir do XML */ }
  }
  return jsonResponse({ ok: true, xml, urlXml: `/api/file/${nomeXml}`, urlPdf: pdf ? `/api/file/${nomePdf}` : "" });
}

// ---------- Privacidade: a saúde do titular só vai para o administrador ----------
// Quem não é administrador vê a saúde dos OUTROS integrantes (se tiver acesso à página Saúde)
// e o que ele mesmo criou. Sem acesso à página Saúde, não recebe nenhum dado de saúde.
const LISTAS_SAUDE = ["saudeRegistros", "saudeExames", "saudeConsultas", "saudeMedicacoes", "saudeCotacoesMed",
  "saudeInternacoes", "saudeEspecialistas", "saudeAgenda", "saudeBiometria", "saudeDoacoes",
  "saudeAtestados", "saudeOdontologia", "saudeArquivos",
  "saudeAvaliacoes", "saudeTreinos", "saudeTreinoLog", "saudeDietas", "saudePsico", "saudeCrise",
  "saudeAlimentacao", "saudeCpap", "saudeExMidias", "saudeMetas"];
const LISTAS_FILTRADAS = [...LISTAS_SAUDE, "financas", "frotaSeguros", "auditLog"];
const SO_PROPRIO = ["saudeArquivos", "saudeEspecialistas", "saudeCotacoesMed", "saudePsico", "saudeCrise"];
const CAMPOS_FICHA = ["sangue", "alergias", "plano", "cronicas", "doacoesSangue", "sexoDoacao", "internacoesResumo"];

const titularDe = db => ((db.familia || []).find(f => f.papel === "Titular") || {}).id || "fam_mavi";
const temFrota = u => !u.allowedPages || u.allowedPages.includes("frota.html");
const temSaude = u => !u.allowedPages || u.allowedPages.includes("saude.html");

function regraVisivel(db, user) {
  const titular = titularDe(db);
  return (lista, x) => {
    if (lista === "financas") return !/sa[uú]de/i.test(x.categoria || "") || x._dono === user.login;
    if (lista === "frotaSeguros") return temFrota(user); // as apólices em PDF trazem documentos pessoais
    if (lista === "auditLog") return (temFrota(user) || x.modulo !== "frotaSeguros") && !/^saude|^familia/.test(x.modulo || "") && !/Consulta /.test(x.item || "");
    if (!temSaude(user)) return false;
    if (x._dono === user.login) return true;
    return !SO_PROPRIO.includes(lista) && !!x.membroId && x.membroId !== titular && x.membroId !== "geral";
  };
}

function filtrarParaUsuario(db, user) {
  if (!db || !user || user.role === "admin") return db;
  const visivel = regraVisivel(db, user);
  const out = { ...db };
  LISTAS_FILTRADAS.forEach(k => {
    if (Array.isArray(db[k])) out[k] = db[k].filter(x => visivel(k, x));
  });
  const titular = titularDe(db);
  out.familia = (db.familia || []).map(f => {
    if (temSaude(user) && f.id !== titular) return f;
    const limpo = { ...f };
    CAMPOS_FICHA.forEach(c => delete limpo[c]);
    return limpo;
  });
  if (!temSaude(user)) { out.vacinas = {}; out.vacinasDetalhes = {}; }
  // nunca entrega a senha de outra pessoa
  out.usuarios = (db.usuarios || []).map(u => {
    if (u.login === user.login) return u;
    const { senha, ...resto } = u;
    return resto;
  });
  return out;
}

// Ao salvar, devolve ao banco tudo o que este usuário não recebeu
function preservarOcultos(enviado, atual, user) {
  const visivel = regraVisivel(atual, user);
  const out = { ...enviado };
  LISTAS_FILTRADAS.forEach(k => {
    const antigos = atual[k] || [];
    const ocultos = antigos.filter(x => !visivel(k, x));
    const idsOcultos = new Set(ocultos.map(x => String(x.id)));
    const idsAntigos = new Set(antigos.map(x => String(x.id)));
    const novos = (enviado[k] || [])
      .filter(x => !idsOcultos.has(String(x.id)))
      .map(x => (k !== "auditLog" && !idsAntigos.has(String(x.id))) ? { ...x, _dono: user.login } : x)
      .filter(x => visivel(k, x));
    out[k] = [...novos, ...ocultos];
    if (k === "auditLog") out[k] = out[k].sort((a, b) => String(b.iso || "").localeCompare(String(a.iso || ""))).slice(0, 1000);
  });
  const titular = titularDe(atual);
  out.familia = (enviado.familia || atual.familia || []).map(f => {
    const antigo = (atual.familia || []).find(a => a.id === f.id);
    if (!antigo) return f;
    if (f.id === titular) return antigo;
    if (temSaude(user)) return f;
    const comFicha = { ...f };
    CAMPOS_FICHA.forEach(c => { if (c in antigo) comFicha[c] = antigo[c]; });
    return comFicha;
  });
  (atual.familia || []).forEach(a => { if (!out.familia.some(f => f.id === a.id) && a.id === titular) out.familia.unshift(a); });
  if (!temSaude(user)) { out.vacinas = atual.vacinas; out.vacinasDetalhes = atual.vacinasDetalhes; }
  return out;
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
        return jsonResponse({ ok: true, updatedAt: registro.updatedAt, db: filtrarParaUsuario(registro.db, achado) }, 200,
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

    // Consulta de NF-e pela chave de acesso (POST: exige permissão de gravação)
    if (path.startsWith("/api/nfe/") && request.method === "POST") {
      try { return await buscarNFe(env, path.slice("/api/nfe/".length)); }
      catch { return jsonResponse({ error: "Falha ao consultar o serviço de notas." }, 502); }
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
      const pediuTrecho = request.headers.has("Range");
      const obj = await env.R2_BUCKET.get(key, pediuTrecho ? { range: request.headers } : undefined);
      if (!obj) return new Response("Arquivo não encontrado", { status: 404 });
      const headers = new Headers();
      obj.writeHttpMetadata(headers);
      headers.set("etag", obj.httpEtag);
      headers.set("Cache-Control", "private, max-age=31536000, immutable");
      if (pediuTrecho && obj.range) {
        const inicio = obj.range.offset ?? (obj.range.suffix ? obj.size - obj.range.suffix : 0);
        const tamanho = obj.range.length ?? obj.size - inicio;
        headers.set("Content-Range", `bytes ${inicio}-${inicio + tamanho - 1}/${obj.size}`);
        return new Response(obj.body, { status: 206, headers });
      }
      return new Response(obj.body, { headers });
    }

    // 3. Sincronização do Banco JSON no KV (extraindo mídias Base64 para o R2)
    if (path === "/api/sync") {
      if (!env.MIRANTE_KV) return jsonResponse({ error: "MIRANTE_KV não configurado" }, 500);

      if (request.method === "GET") {
        // O aparelho já tem a versão atual: responde sem reenviar o banco inteiro
        if (registro && url.searchParams.get("desde") === String(registro.updatedAt)) {
          return jsonResponse({ igual: true, updatedAt: registro.updatedAt });
        }
        return jsonResponse(registro ? { ...registro, db: filtrarParaUsuario(registro.db, user) } : { empty: true, updatedAt: 0 });
      }

      if (request.method === "POST") {
        try {
          const payload = await request.json();
          if (!payload || !payload.db) return jsonResponse({ error: "Payload inválido" }, 400);

          // Outro aparelho gravou depois da versão de onde este partiu: devolve a atual para o aparelho unir as duas
          if (registro && user && payload.base !== undefined && Number(registro.updatedAt) > Number(payload.base)) {
            return jsonResponse({ conflito: true, updatedAt: registro.updatedAt, db: filtrarParaUsuario(registro.db, user) }, 409);
          }

          // Só administrador altera usuários; os demais mudam apenas a própria senha
          if (user && user.role !== "admin") {
            payload.db = preservarOcultos(payload.db, registro.db, user);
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
          return jsonResponse({ ok: true, updatedAt, db: filtrarParaUsuario(cleanDb, eu || user) }, 200,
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
