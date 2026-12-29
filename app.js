const SEED_BACKUP_DB = {
  siteLogo: "logo.png",
  siteIcon: "icon-192.png",
  siteTitle: "PORTAL DO PROPRIETÁRIO",
  siteSubtitle: "Gestão Patrimonial & Familiar",
  galleryCarousel: [],
  usuarios: [
    {
      id: 1,
      nome: "Administrador Inicial",
      login: "setup",
      senha: "ChangeMe@2026",
      role: "admin",
      primeiroAcesso: true,
      ativo: true,
      allowedPages: [
        "index.html", "obras.html", "ideias.html", "pomar.html", "agua.html",
        "equipe.html", "imoveis.html", "frota.html", "saude.html", "financeiro.html", "cadastros.html"
      ],
      poderes: { criar: true, editar: true, excluir: true, financeiro: true }
    },
    {
      id: 2,
      nome: "Visualização",
      login: "viewer",
      senha: "",
      role: "viewer",
      ativo: false,
      allowedPages: [],
      poderes: { criar: false, editar: false, excluir: false, financeiro: false }
    }
  ],
  etapas: [],
  galeriaEtapas: [],
  cronologiaPosts: [],
  gpsPoints: [],
  fornecedores: [],
  fornGrupos: ["Construção Civil", "Energia Solar & Elétrica", "Frota & Oficina", "Outros Serviços", "Pomar & Agrofloresta", "Recursos Hídricos / Pipa"],
  produtos: [],
  prodCategorias: ["Construção Básica", "Hidráulica", "Elétrica", "Tintas & Acabamentos", "Madeira & Cobertura", "Ferramentas & EPI"],
  servUnidades: ["Hora", "Diária", "Metro Linear", "Metro Quadrado (m²)", "Empreita / Fechado", "Mensal"],
  servicosCatalogo: [],
  carros: [],
  veicTipos: ["100% Elétrico (kWh)", "Diesel (Litros)", "Gasolina / Etanol (Litros)", "Híbrido (Litros + kWh)"],
  veicCategorias: [
    "Recarga Elétrica / Wallbox", "Abastecimento Diesel / Combustível", "Revisão & Manutenção Mecânica",
    "Seguro Veicular", "IPVA / Licenciamento / Taxas", "Pneus, Alinhamento & Suspensão",
    "Acessórios Overland / Equipamentos", "Lavagem, Estética & Estacionamento", "Multas / Pedágios / Outros"
  ],
  frotaManutencoes: [],
  familia: [],
  famPapeis: ["Titular", "Cônjuge", "Filho(a)", "Familiar"],
  sanguesLista: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
  aguaOrigens: [],
  imoveisLista: [],
  pomarSetores: [],
  pomarStatusLista: ["Recém-plantada / Adaptação", "Desenvolvimento Vegetativo", "Floração", "Frutificação / Colheita", "Em Tratamento / Poda"],
  pomarManejoTipos: ["Adubação Orgânica / Química", "Poda de Formação / Limpeza", "Irrigação / Gotejamento", "Controle Fitossanitário", "Coroamento & Cobertura Morta", "Colheita / Avaliação"],
  pomarCompras: [],
  trabVinculos: ["Fixo Mensal", "Diária / Empreita", "Empreita / Serviço", "Consultoria Técnica"],
  casaTipos: ["Manutenção Preventiva", "Reparo Corretivo", "Energia / Conta Fixa", "Internet / Starlink", "Imposto / Taxa Patrimonial", "Equipamento / Ferramenta"],
  saudeTipos: ["Consulta Médica", "Exame Laboratorial", "Exame de Imagem", "Prescrição / Receita", "Biometria / Medidas", "Internação / Procedimento"],
  vacinasLista: [
    "BCG", "Hepatite B", "Penta / DTP", "VIP / VOP (Poliomielite)", "Rotavírus",
    "Pneumocócica 10/13", "Meningocócica C / ACWY", "Febre Amarela", "Tríplice Viral (SCR)",
    "Varicela", "Hepatite A", "HPV", "Influenza (Gripe)", "COVID-19", "dTpa (Tétano/Difteria)"
  ],
  finCategorias: [
    "Investimentos / Aquisição Rural", "Documentação & Cartório", "Rateio Sócios / Reembolsos",
    "Venda de Lotes / Receitas", "Doações & Comunidade", "Moradia & Contas Fixas",
    "Alimentação & Supermercado", "Educação & Filhos", "Saúde & Bem-estar", "Lazer & Expedições"
  ],
  trabalhadores: [],
  rdo: [],
  compras: [],
  plantas: [],
  agua: [],
  pagamentosTrab: [],
  casa: [],
  abastecimentos: [],
  saudeRegistros: [],
  saudeExames: [],
  saudeConsultas: [],
  saudeMedicacoes: [],
  saudeCotacoesMed: [],
  saudeInternacoes: [],
  saudeEspecialistas: [],
  saudeAgenda: [],
  saudeBiometria: [],
  vacinas: {},
  vacinasDetalhes: {},
  financas: [],
  ideias: [],
  projetoArquitetonico: {},
  orcamentosItens: [],
  orcamentosPropostas: [],
  rateioSocios: [],
  rateioRegras: [],
  pendenciasObra: [],
  listaComprasObra: [],
  sobrasObra: [],
  contatosCadastro: [],
  equipeRdoCatalogo: [],
  equipRdoCatalogo: [],
  auditLog: []
};

const STORAGE_KEY = "portal_master_db";
const SESSION_KEY = "portal_session";
const COOKIE_SESSION_NAME = "portal_auth";
const LEGACY_KEYS = [
  "mirante_amay_master_db", "mirante_amay_db_v5", "mirante_amay_db_v4",
  "mirante_amay_db_v3", "mirante_amay_db_v2", "mirante_amay_db_v1"
];
const IDB_NAME = "PortalHighResDB";
const IDB_STORE = "master_store";
const SYNC_META_KEY = "portal_sync_meta";
const BASE_KEY = `${STORAGE_KEY}_base`; // cópia da última versão recebida da nuvem

let currentUser = null;
let pendingRedirectUrl = null;
let quickAddContext = null;
let memoryDBCache = null;
let activePasteFileInput = null;
let syncPushTimer = null;
let syncInFlight = false;

const PORTAL_MODULES = [
  { file: "index.html", icon: "🏡", label: "Início", target: "home" },
  { file: "obras.html", icon: "🏗️", label: "Obras", target: "obra" },
  { file: "ideias.html", icon: "💡", label: "Ideias", target: "ideias" },
  { file: "pomar.html", icon: "🌱", label: "Pomar", target: "pomar" },
  { file: "agua.html", icon: "💧", label: "Água", target: "agua" },
  { file: "equipe.html", icon: "👷", label: "Equipe", target: "equipe" },
  { file: "imoveis.html", icon: "🏠", label: "Imóveis", target: "imoveis" },
  { file: "frota.html", icon: "🚙", label: "Frota", target: "veiculos" },
  { file: "energia.html", icon: "⚡", label: "Energia", target: "energia" },
  { file: "saude.html", icon: "🩺", label: "Saúde", target: "saude" },
  { file: "financeiro.html", icon: "💰", label: "Financeiro", target: "financas" },
  { file: "cadastros.html", icon: "⚙️", label: "Cadastros", target: "cadastros" }
];
const PAGE_ROUTES = Object.fromEntries(PORTAL_MODULES.map(m => [m.target, m.file]));
const DEFAULT_CAROUSEL = [];
const DEFAULT_PORTAL_GROUPS = PORTAL_MODULES.filter(m => m.target !== "home").map(m => ({
  id: `grp_${m.target}`,
  icon: m.icon,
  titulo: m.label,
  desc: "",
  target: m.target,
  img: ""
}));
const DEFAULT_RATEIO_REGRAS = [];

const ALIAS_BIO_SAUDE = {
  "colesterol nao hdl": "Colesterol Não-HDL",
  "creatinina": "Creatinina Sérica",
  "glicose": "Glicose Jejum",
  "hemacias": "Hemácias (Eritrócitos)",
  "leucocitos": "Leucócitos Totais",
  "potassio": "Potássio Sérico",
  "tsh": "TSH Ultrassensível",
  "ureia": "Ureia Sérica",
  "tfg estimada ckd epi nao negro": "eTFG (Filtração Glomerular CKD-EPI)",
  "tfg estimada ckd epi": "eTFG (Filtração Glomerular CKD-EPI)"
};

const CAT_MAP_SAUDE = {
  "imagem / ultrassonografia": "Imagem (US / RX / TC / RM)",
  "cardiologia / funcional": "Cardiológico (ECG / Eco / Mapa)"
};

const TABELAS_RASTREADAS = [
  "compras", "rdo", "etapas", "galeriaEtapas", "cronologiaPosts", "fornecedores",
  "contatosCadastro", "plantas", "agua", "trabalhadores", "pagamentosTrab", "casa",
  "carros", "abastecimentos", "frotaManutencoes", "frotaReceitas", "frotaPercursos", "frotaLembretes", "frotaLocais", "frotaSeguros", "frotaConsertos", "frotaDiario", "energiaFaturas", "energiaUCs", "energiaOrcamentos", "energiaDocs", "pomarCompras", "saudeRegistros",
  "saudeExames", "saudeConsultas", "ideias", "produtos", "orcamentosItens",
  "orcamentosPropostas", "usuarios", "pendenciasObra", "listaComprasObra", "sobrasObra"
];

function openHighResIDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error("IndexedDB indisponível"));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = e => {
      const idb = e.target.result;
      if (!idb.objectStoreNames.contains(IDB_STORE)) idb.createObjectStore(IDB_STORE);
    };
    req.onsuccess = e => resolve(e.target.result);
    req.onerror = e => reject(e.target.error);
  });
}

async function saveToIndexedDB(db, chave = STORAGE_KEY) {
  try {
    const idb = await openHighResIDB();
    return await new Promise(resolve => {
      const tx = idb.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(db, chave);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch { return false; }
}

async function loadFromIndexedDB(chave = STORAGE_KEY) {
  try {
    const idb = await openHighResIDB();
    return await new Promise(resolve => {
      const tx = idb.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).get(chave);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch { return null; }
}

function cleanupLegacyStorage() {
  LEGACY_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch {} });
}

function persistMasterDB(db) {
  memoryDBCache = db;
  cleanupLegacyStorage();
  saveToIndexedDB(db);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(db)); }
  catch { try { localStorage.removeItem(STORAGE_KEY); } catch {} }
}

function getCurrentPageFile() {
  const seg = (window.location.pathname.split("/").pop() || "index.html").trim();
  if (!seg) return "index.html";
  return seg.includes(".") ? seg : `${seg}.html`;
}

function setAuthCookie(payloadObj, days = 180) {
  try {
    const val = encodeURIComponent(JSON.stringify(payloadObj));
    const maxAge = days * 24 * 60 * 60;
    const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${COOKIE_SESSION_NAME}=${val}; path=/; max-age=${maxAge}; SameSite=Lax${secureFlag}`;
    localStorage.setItem(SESSION_KEY, JSON.stringify(payloadObj));
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payloadObj));
  } catch {}
}

function getAuthCookie() {
  try { const ls = localStorage.getItem(SESSION_KEY); if (ls) return JSON.parse(ls); } catch {}
  try {
    for (const c of (document.cookie ? document.cookie.split("; ") : [])) {
      if (c.startsWith(COOKIE_SESSION_NAME + "=")) {
        return JSON.parse(decodeURIComponent(c.slice(COOKIE_SESSION_NAME.length + 1)));
      }
    }
  } catch {}
  try { const ss = sessionStorage.getItem(SESSION_KEY); if (ss) return JSON.parse(ss); } catch {}
  return null;
}

function clearAuthCookie() {
  try {
    document.cookie = `${COOKIE_SESSION_NAME}=; path=/; max-age=0; SameSite=Lax`;
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
}

function normalizarChaveCadastro(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .trim();
}

function hashCadastro(valor) {
  let h = 2166136261;
  for (const ch of normalizarChaveCadastro(valor)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

// Avanço geral da obra: só existe com o orçamento de todas as etapas, que diz quanto cada uma pesa.
// Sem isso, a média trataria Ferramentas e Casa Principal como iguais; as páginas mostram as etapas prontas.
function calcularAvancoObra(etapas) {
  const lista = etapas || [], pct = e => Math.min(100, Math.max(0, Number(e.pct) || 0)), peso = e => Number(e.orcamento) || 0;
  const total = lista.reduce((s, e) => s + peso(e), 0);
  return {
    pct: lista.length && lista.every(e => peso(e) > 0) ? Math.round(lista.reduce((s, e) => s + pct(e) * peso(e), 0) / total) : null,
    total: lista.length, prontas: lista.filter(e => pct(e) >= 100).length, andamento: lista.filter(e => pct(e) > 0 && pct(e) < 100).length
  };
}

function novoIdCadastro(prefixo) {
  return `${prefixo}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function vincularEntidadeCadastro(db, papel, registro) {
  db.contatosCadastro = db.contatosCadastro || [];
  const campoId = papel === "trabalhador" ? "trabalhadorId" : "fornecedorId";
  const chave = normalizarChaveCadastro(registro.nome);
  let entidade = db.contatosCadastro.find(c => String(c[campoId] || "") === String(registro.id));
  if (!entidade && registro.contatoId) {
    entidade = db.contatosCadastro.find(c => String(c.id) === String(registro.contatoId));
  }
  if (!entidade && chave) {
    const candidatas = db.contatosCadastro.filter(c => normalizarChaveCadastro(c.nome) === chave && !c[campoId]);
    if (candidatas.length === 1) { entidade = candidatas[0]; entidade.revisarVinculo = true; }
  }
  if (!entidade) {
    const mesmoNome = db.contatosCadastro.some(c => normalizarChaveCadastro(c.nome) === chave);
    entidade = {
      id: `contato_${papel}_${hashCadastro(chave)}_${String(registro.id)}`,
      nome: registro.nome,
      papeis: [],
      revisarVinculo: !!mesmoNome,
      origem: "cadastro"
    };
    db.contatosCadastro.push(entidade);
  }
  entidade.nome = registro.nome || entidade.nome;
  entidade.papeis = Array.from(new Set([...(entidade.papeis || []), papel]));
  entidade[campoId] = registro.id;
  registro.contatoId = entidade.id;
  return entidade;
}

function garantirTrabalhadorCadastro(db, dados = {}) {
  db.trabalhadores = db.trabalhadores || [];
  const nome = String(dados.nome || "").trim();
  const chave = normalizarChaveCadastro(nome);
  if (!chave) return null;
  const encontrados = db.trabalhadores.filter(t => normalizarChaveCadastro(t.nome) === chave);
  if (encontrados.length > 1) return null;
  if (encontrados.length === 1) return encontrados[0];
  const trabalhador = {
    id: dados.id || novoIdCadastro("trab"),
    nome,
    vinculo: dados.vinculo || "Diária / Empreita",
    funcao: dados.funcao || "",
    base: Number(dados.base) || 0,
    pix: dados.pix || "",
    statusCadastro: dados.statusCadastro || "ATIVO",
    ativo: true,
    criadoEm: new Date().toISOString()
  };
  db.trabalhadores.unshift(trabalhador);
  vincularEntidadeCadastro(db, "trabalhador", trabalhador);
  db.equipeRdoCatalogo = Array.from(new Set([...(db.equipeRdoCatalogo || []), nome]));
  return trabalhador;
}

function renomearTrabalhadorCadastro(db, id, novoNome) {
  const trabalhador = (db.trabalhadores || []).find(t => String(t.id) === String(id));
  const nome = String(novoNome || "").trim();
  if (!trabalhador || !nome) return false;
  const chave = normalizarChaveCadastro(nome);
  if ((db.trabalhadores || []).some(t => String(t.id) !== String(id) && normalizarChaveCadastro(t.nome) === chave)) {
    alert("Já existe um trabalhador com esse nome.");
    return false;
  }
  trabalhador.nome = nome;
  (db.pagamentosTrab || []).forEach(p => {
    if (String(p.trabalhadorId || "") === String(id)) { p.trabalhador = nome; p.nome = nome; }
  });
  (db.contatosCadastro || []).forEach(c => {
    if (String(c.trabalhadorId || "") === String(id)) c.nome = nome;
  });
  db.equipeRdoCatalogo = Array.from(new Set((db.trabalhadores || []).map(t => t.nome).filter(Boolean)));
  return true;
}

function arquivarTrabalhadorCadastro(db, id) {
  const trabalhador = (db.trabalhadores || []).find(t => String(t.id) === String(id));
  if (!trabalhador) return false;
  trabalhador.ativo = false;
  trabalhador.statusCadastro = "INATIVO";
  return true;
}

function garantirFornecedorCadastro(db, dados = {}) {
  db.fornecedores = db.fornecedores || [];
  const nome = String(dados.nome || "").trim();
  const chave = normalizarChaveCadastro(nome);
  if (!chave) return null;
  let found = db.fornecedores.find(f => normalizarChaveCadastro(f.nome) === chave);
  if (!found) {
    found = {
      id: dados.id || novoIdCadastro("forn"),
      nome,
      grupo: dados.grupo || "Construção Civil",
      esp: dados.esp || "",
      tel: dados.tel || "",
      endereco: dados.endereco || "",
      mapsUrl: dados.mapsUrl || "",
      conversas: [],
      statusCadastro: "ATIVO",
      ativo: true
    };
    db.fornecedores.unshift(found);
  }
  vincularEntidadeCadastro(db, "fornecedor", found);
  return found;
}

function renomearFornecedorCadastro(db, id, novoNome) {
  const fornecedor = (db.fornecedores || []).find(f => String(f.id) === String(id));
  const nome = String(novoNome || "").trim();
  if (!fornecedor || !nome) return false;
  const antigo = fornecedor.nome;
  fornecedor.nome = nome;
  (db.compras || []).forEach(c => { if (c.forn === antigo) c.forn = nome; });
  (db.contatosCadastro || []).forEach(c => { if (String(c.fornecedorId || "") === String(id)) c.nome = nome; });
  return true;
}

function arquivarFornecedorCadastro(db, id) {
  const fornecedor = (db.fornecedores || []).find(f => String(f.id) === String(id));
  if (!fornecedor) return false;
  fornecedor.ativo = false;
  fornecedor.statusCadastro = "INATIVO";
  return true;
}

/* Contato único: a mesma ficha serve de fornecedor, de trabalhador ou dos dois.
   dados.id é o do fornecedor ou o do trabalhador; campo que não vier fica como está.
   Trocar o nome leva o novo para compras, orçamentos e pagamentos. */
function upsertContato360(db, dados = {}) {
  const nome = String(dados.nome || "").trim(), chave = normalizarChaveCadastro(nome);
  if (!chave || chave === "adutora") return null;
  db.fornecedores = db.fornecedores || [];
  db.trabalhadores = db.trabalhadores || [];
  const porId = lista => dados.id ? lista.find(x => String(x.id) === String(dados.id)) : null;
  let forn = porId(db.fornecedores), trab = porId(db.trabalhadores);
  const kAntiga = normalizarChaveCadastro((forn || trab)?.nome || nome);
  const porNome = lista => lista.find(x => normalizarChaveCadastro(x.nome) === kAntiga);
  forn = forn || porNome(db.fornecedores);
  trab = trab || porNome(db.trabalhadores);

  const naEquipe = dados.ehTrabalhador ?? !!(trab && !(trab.foraDaEquipe && trab.ativo === false)), ehForn = dados.ehFornecedor ?? (!!forn || !naEquipe);
  const passar = (alvo, campos) => Object.entries(campos).forEach(([k, v]) => { if (v !== undefined) alvo[k] = v; });
  const ativo = dados.ativo === undefined ? undefined : !!dados.ativo, situacao = ativo === undefined ? undefined : ativo ? "ATIVO" : "INATIVO";
  const comum = {
    nome, tel: dados.tel === undefined ? undefined : String(dados.tel).replace(/\D/g, ""), pix: dados.pix, pixTitular: dados.pixTitular, doc: dados.doc, vendedor: dados.vendedor,
    entregaSerra: dados.entregaSerra, politicaDesconto: dados.politicaDesconto, endereco: dados.endereco, mapsUrl: dados.mapsUrl, obs: dados.obs,
    conversas: dados.conversas, grupo: dados.grupo, esp: dados.esp, ativo, statusCadastro: situacao
  };
  if (ehForn && !forn) db.fornecedores.unshift(forn = { id: novoIdCadastro("forn"), grupo: "Construção Civil", conversas: [], ativo: true, statusCadastro: "ATIVO" });
  if (naEquipe && !trab) db.trabalhadores.unshift(trab = { id: novoIdCadastro("trab"), vinculo: "Diária / Empreita", ativo: true, statusCadastro: "ATIVO", criadoEm: new Date().toISOString() });
  if (forn) passar(forn, comum);
  if (trab) {
    passar(trab, { ...comum, funcao: dados.esp, vinculo: dados.vinculo, base: dados.base === undefined ? undefined : Number(dados.base) || 0 });
    // Saiu da equipe: o cadastro fica arquivado, para o histórico de pagamentos não perder o dono
    if (naEquipe) { if (trab.foraDaEquipe && ativo !== false) Object.assign(trab, { ativo: true, statusCadastro: "ATIVO" }); delete trab.foraDaEquipe; }
    else Object.assign(trab, { foraDaEquipe: true, ativo: false, statusCadastro: "INATIVO" });
  }
  if (kAntiga !== chave) {
    const era = (id, dono, n) => (id && dono && String(id) === String(dono.id)) || normalizarChaveCadastro(n) === kAntiga;
    (db.compras || []).forEach(c => { if (era(c.fornecedorId, forn, c.forn)) c.forn = nome; });
    (db.orcamentosPropostas || []).forEach(p => { if (era(p.fornecedorId, forn, p.empresa)) p.empresa = nome; });
    (db.pagamentosTrab || []).forEach(p => { if (era(p.trabalhadorId, trab, p.trabalhador || p.nome)) { p.trabalhador = nome; p.nome = nome; } });
    db.equipeRdoCatalogo = Array.from(new Set(db.trabalhadores.map(t => t.nome).filter(Boolean)));
  }
  return { forn, trab };
}

function normalizarCadastrosObra(db) {
  db.trabalhadores = (db.trabalhadores || []).map(t => ({
    ...t,
    ativo: t.ativo !== false && t.statusCadastro !== "INATIVO",
    statusCadastro: t.statusCadastro || "ATIVO"
  }));
  db.fornecedores = (db.fornecedores || []).map(f => ({
    ...f,
    ativo: f.ativo !== false && f.statusCadastro !== "INATIVO",
    statusCadastro: f.statusCadastro || "ATIVO",
    conversas: f.conversas || []
  }));
  db.pagamentosTrab = (db.pagamentosTrab || []).map(p => ({
    ...p,
    nome: p.nome || p.trabalhador || "",
    trabalhador: p.trabalhador || p.nome || "",
    status: p.status || (p.pago === false ? "A Pagar" : "Pago")
  }));
  db.contatosCadastro = db.contatosCadastro || [];
  db.equipeRdoCatalogo = db.equipeRdoCatalogo || [];
  db.trabalhadores.forEach(t => vincularEntidadeCadastro(db, "trabalhador", t));
  db.fornecedores.forEach(f => vincularEntidadeCadastro(db, "fornecedor", f));
  return db;
}

function normChaveSaude(v) {
  return String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
function canonBiomarcadorNome(nome) { return ALIAS_BIO_SAUDE[normChaveSaude(nome)] || String(nome || "").trim(); }
function canonCategoriaSaude(cat) {
  const achou = Object.entries(CAT_MAP_SAUDE).find(([k]) => normChaveSaude(k) === normChaveSaude(cat));
  return achou ? achou[1] : String(cat || "").trim();
}

function normalizarSaudeDB(db) {
  if (!db || !Array.isArray(db.saudeExames)) return;
  db.saudeExames = db.saudeExames.map(ex => {
    const out = { ...ex };
    if (out.categoria) out.categoria = canonCategoriaSaude(out.categoria);
    if (Array.isArray(out.biomarcadores)) {
      const mapa = new Map();
      for (const b of out.biomarcadores) {
        const nome = canonBiomarcadorNome(b.nome);
        const chave = normChaveSaude(nome);
        const item = { ...b, nome };
        const ant = mapa.get(chave);
        if (!ant || ((ant.refMin == null && ant.refMax == null) && (item.refMin != null || item.refMax != null))) {
          mapa.set(chave, item);
        }
      }
      out.biomarcadores = [...mapa.values()];
    }
    return out;
  });
}

function usuarioEstaAtivo(u) {
  return !!(u && u.ativo !== false && u.senha);
}

function normalizeDBStructure(db) {
  const base = db && typeof db === "object" ? db : {};
  const out = { ...SEED_BACKUP_DB, ...base };
  const arrays = [
    "usuarios", "galleryCarousel", "rateioSocios", "rateioRegras", "etapas", "galeriaEtapas",
    "cronologiaPosts", "gpsPoints", "fornecedores", "fornGrupos", "produtos", "prodCategorias",
    "servUnidades", "servicosCatalogo", "carros", "veicTipos", "veicCategorias", "frotaManutencoes",
    "familia", "famPapeis", "sanguesLista", "aguaOrigens", "imoveisLista", "pomarSetores",
    "pomarStatusLista", "pomarManejoTipos", "pomarCompras", "trabVinculos", "casaTipos",
    "saudeTipos", "vacinasLista", "finCategorias", "trabalhadores", "rdo", "compras",
    "plantas", "agua", "pagamentosTrab", "casa", "abastecimentos", "saudeRegistros",
    "saudeExames", "saudeConsultas", "saudeMedicacoes", "saudeCotacoesMed", "saudeInternacoes",
    "saudeEspecialistas", "saudeAgenda", "saudeBiometria", "financas", "ideias",
    "orcamentosItens", "orcamentosPropostas", "pendenciasObra", "listaComprasObra",
    "sobrasObra", "contatosCadastro", "equipeRdoCatalogo", "equipRdoCatalogo", "auditLog",
    "frotaReceitas", "frotaPercursos", "frotaLembretes", "frotaLocais", "frotaSeguros", "frotaConsertos", "frotaDiario",
    "energiaFaturas", "energiaUCs", "energiaOrcamentos", "energiaDocs"
  ];
  arrays.forEach(k => {
    if (!Array.isArray(out[k])) out[k] = Array.isArray(SEED_BACKUP_DB[k]) ? [...SEED_BACKUP_DB[k]] : [];
  });
  out.portalGroups = Array.isArray(base.portalGroups) && base.portalGroups.length ? base.portalGroups : DEFAULT_PORTAL_GROUPS;
  out.vacinas = base.vacinas && typeof base.vacinas === "object" ? base.vacinas : {};
  out.vacinasDetalhes = base.vacinasDetalhes && typeof base.vacinasDetalhes === "object" ? base.vacinasDetalhes : {};
  out.projetoArquitetonico = base.projetoArquitetonico && typeof base.projetoArquitetonico === "object" ? base.projetoArquitetonico : {};
  normalizarSaudeDB(out);
  normalizarCadastrosObra(out);
  return out;
}

function loadDB() {
  if (memoryDBCache) return memoryDBCache;
  let raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    for (const k of LEGACY_KEYS) {
      const legacy = localStorage.getItem(k);
      if (legacy) { raw = legacy; break; }
    }
  }
  const db = normalizeDBStructure(raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(SEED_BACKUP_DB)));
  memoryDBCache = db;
  return db;
}

function getCarimboUsuarioAtual() {
  if (currentUser) return `${currentUser.nome} (${currentUser.login})`;
  const auth = getAuthCookie();
  return auth?.login ? `${auth.login}` : "Sistema";
}

function getCarimboDataHora() {
  const d = new Date();
  return { texto: `${d.toLocaleDateString("pt-BR")} ${d.toLocaleTimeString("pt-BR")}`, iso: d.toISOString() };
}

function identificarRegistroAuditoria(item) {
  if (!item || typeof item !== "object") return "Registro";
  return item.titulo || item.nome || item.item || item.descricao || item.etapa || item.frente || item.empresa || item.placa || `ID ${item.id || ""}`;
}

function compararCamposAuditoria(antigo, novo) {
  const mudancas = [];
  const ignorar = new Set([
    "criadoPor", "criadoEm", "criadoEmIso", "atualizadoPor", "atualizadoEm",
    "fotos", "notaFotos", "notaFoto", "imagem", "src", "img", "foto", "fotoCapa",
    "historico", "conversas", "pdfs", "galeria"
  ]);
  new Set([...Object.keys(antigo || {}), ...Object.keys(novo || {})]).forEach(k => {
    if (ignorar.has(k)) return;
    const vAnt = antigo[k], vNov = novo[k];
    if (k === "senha") { if (vAnt !== vNov) mudancas.push("senha alterada"); return; }
    if (typeof vAnt === "object" || typeof vNov === "object") return;
    if (String(vAnt ?? "") !== String(vNov ?? "")) {
      mudancas.push(`${k}: "${vAnt ?? "vazio"}" -> "${vNov ?? "vazio"}"`);
    }
  });
  if (mudancas.length) return mudancas.join(" | ");
  return JSON.stringify(antigo) !== JSON.stringify(novo) ? "Anexo, PDF, foto, checklist ou sub-item modificado" : "";
}

function registrarAuditoriaGlobal(dbNovo) {
  if (!dbNovo || typeof dbNovo !== "object") return dbNovo;
  const usuario = getCarimboUsuarioAtual();
  const agora = getCarimboDataHora();
  const dbAnt = memoryDBCache || {};
  if (!Array.isArray(dbNovo.auditLog)) dbNovo.auditLog = [];
  TABELAS_RASTREADAS.forEach(tabela => {
    const listaNova = dbNovo[tabela];
    if (!Array.isArray(listaNova)) return;
    const listaAnt = Array.isArray(dbAnt[tabela]) ? dbAnt[tabela] : [];
    const mapaAnt = new Map();
    listaAnt.forEach((it, i) => mapaAnt.set(it?.id !== undefined ? String(it.id) : `idx_${i}`, it));
    const chavesAtuais = new Set();
    // Importações grandes viram uma única linha, para não apagar o histórico da auditoria
    const qtdNovos = listaNova.filter((it, i) => it && !mapaAnt.has(it.id !== undefined ? String(it.id) : `idx_${i}`)).length;
    const emLote = qtdNovos > 20;
    if (emLote) dbNovo.auditLog.unshift({ id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, dataHora: agora.texto, iso: agora.iso, usuario, acao: "CRIOU", modulo: tabela, item: `${qtdNovos} registros`, detalhe: `Inclusão em lote (${usuario})` });
    listaNova.forEach((item, i) => {
      if (!item || typeof item !== "object") return;
      if (!item.criadoPor) item.criadoPor = usuario;
      if (!item.criadoEm) item.criadoEm = agora.texto;
      const k = item.id !== undefined ? String(item.id) : `idx_${i}`;
      chavesAtuais.add(k);
      const itemAnt = mapaAnt.get(k);
      if (!itemAnt) {
        if (!emLote) dbNovo.auditLog.unshift({ id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, dataHora: agora.texto, iso: agora.iso, usuario, acao: "CRIOU", modulo: tabela, item: identificarRegistroAuditoria(item), detalhe: `Novo registro incluído (${usuario})` });
      } else {
        const diff = compararCamposAuditoria(itemAnt, item);
        if (diff) dbNovo.auditLog.unshift({ id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, dataHora: agora.texto, iso: agora.iso, usuario, acao: "ALTEROU", modulo: tabela, item: identificarRegistroAuditoria(item), detalhe: diff });
      }
    });
    const qtdRemovidos = listaAnt.filter((it, i) => it && !chavesAtuais.has(it.id !== undefined ? String(it.id) : `idx_${i}`)).length;
    if (qtdRemovidos > 20) dbNovo.auditLog.unshift({ id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, dataHora: agora.texto, iso: agora.iso, usuario, acao: "EXCLUIU", modulo: tabela, item: `${qtdRemovidos} registros`, detalhe: `Remoção em lote (${usuario})` });
    else listaAnt.forEach((itemAnt, i) => {
      if (!itemAnt || typeof itemAnt !== "object") return;
      const k = itemAnt.id !== undefined ? String(itemAnt.id) : `idx_${i}`;
      if (!chavesAtuais.has(k)) {
        const resumo = Object.entries(itemAnt)
          .filter(([chave, val]) => typeof val !== "object" && !["senha", "src", "img", "imagem", "foto", "notaFoto"].includes(chave))
          .slice(0, 5)
          .map(([chave, val]) => `${chave}: ${val}`)
          .join(" | ");
        dbNovo.auditLog.unshift({ id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, dataHora: agora.texto, iso: agora.iso, usuario, acao: "EXCLUIU", modulo: tabela, item: identificarRegistroAuditoria(itemAnt), detalhe: `Registro removido (${resumo})` });
      }
    });
  });
  // limpa senhas que versões antigas escreveram no histórico
  dbNovo.auditLog.forEach(l => { if (l.modulo === "usuarios" && /senha: /.test(l.detalhe || "")) l.detalhe = l.detalhe.replace(/senha: ".*?" -> ".*?"(?= \| |$)/g, "senha alterada").replace(/senha: [^|)]*(\| )?/g, ""); });
  if (dbNovo.auditLog.length > 1000) dbNovo.auditLog = dbNovo.auditLog.slice(0, 1000);
  return dbNovo;
}

function isLoggedIn() { return !!currentUser; }
function isAdmin() { return !!(currentUser && currentUser.role === "admin"); }
function canWrite() {
  if (!currentUser) return false;
  if (currentUser.role === "admin") return true;
  const p = currentUser.poderes || {};
  return !!(p.criar || p.editar);
}
function canDelete() {
  if (!currentUser) return false;
  if (currentUser.role === "admin") return true;
  return !!(currentUser.poderes && currentUser.poderes.excluir);
}

function saveDB(db) {
  // Estado gravado antes desta alteração, usado para a auditoria
  let anterior = null;
  try { anterior = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch {}
  if (!canWrite()) {
    if (anterior) memoryDBCache = anterior;
    alert("Seu perfil é apenas de visualização. Solicite permissão de edição ao administrador.");
    return false;
  }
  normalizarSaudeDB(db);
  normalizarCadastrosObra(db);
  if (anterior) memoryDBCache = anterior;
  registrarAuditoriaGlobal(db);
  persistMasterDB(db);
  scheduleCloudPush();
  return true;
}

function renderUnifiedChrome() {
  const db = loadDB();
  const titulo = db.siteTitle || "PORTAL";
  const subtitulo = db.siteSubtitle || "Gestão Patrimonial & Familiar";
  const icone = db.siteIcon || "icon-192.png";
  const currentFile = getCurrentPageFile();
  const allowed = currentUser
    ? (isAdmin() ? PORTAL_MODULES.map(m => m.file) : (Array.isArray(currentUser.allowedPages) ? currentUser.allowedPages : []))
    : [];
  const modsVisiveis = PORTAL_MODULES.filter(m => allowed.includes(m.file) && m.file !== "cadastros.html" && m.file !== "equipe.html");
  // Equipe e o Painel ficam dentro do menu Gestão
  const temPainel = allowed.includes("financeiro.html"), temEquipe = allowed.includes("equipe.html");
  const linksGestao = (temPainel ? '<a href="financeiro.html#painel">📊 Painel de Gestão</a>' : "") + (temEquipe ? '<a href="equipe.html">👷 Equipe</a>' : "");
  const soAdmin = currentUser && isAdmin();
  const headerEl = document.querySelector("header");
  if (headerEl) {
    headerEl.innerHTML = `<a class="brand-bar" href="${allowed.includes("index.html") ? "index.html" : (allowed[0] || "index.html")}"><div class="brand-mark"><img src="${icone}" alt="${titulo}"></div><div class="brand-text"><h1>${titulo}</h1><span>${subtitulo}</span></div></a><nav class="header-nav auth-only">${modsVisiveis.map(m => `<a class="header-link ${currentFile === m.file ? "active" : ""}" href="${m.file}">${m.label}</a>`).join("")}</nav><div class="header-actions"><span id="session-badge" class="user-pill hidden"></span><div id="extra-header-slot" style="display:inline-flex; gap:6px;"></div>${currentUser && (soAdmin || canWrite() || linksGestao) ? `<div class="admin-dropdown auth-only"><button type="button" class="btn-top ${currentFile === "equipe.html" ? "active" : ""}" onclick="toggleUnifiedAdminMenu(event)">Gestão ▾</button><div id="unified-admin-menu" class="admin-dropdown-menu hidden">${linksGestao}<a class="admin-only" href="cadastros.html">Cadastros &amp; Produtos</a><a class="admin-only" href="cadastros.html#tab-usuarios">Usuários &amp; Poderes</a><a class="admin-only" href="cadastros.html#tab-auditoria">Tabela de Auditoria</a><a class="admin-only" href="cadastros.html#tab-identidade">Fotos do Carrossel</a><button class="admin-only" type="button" onclick="exportBackup()">Exportar Backup</button><button class="admin-only" type="button" onclick="triggerGlobalRestore()">Restaurar Backup</button></div></div>` : ""}<button id="btn-header-login" class="btn-top btn-login-accent" onclick="abrirModalLogin()">Entrar</button><button id="btn-header-logout" class="btn-top hidden" onclick="fazerLogout()">Sair</button></div>`;
  }
  const bottomEl = document.querySelector("nav.bottom-nav");
  if (bottomEl) {
    bottomEl.innerHTML = modsVisiveis.map(m => `<a class="b-nav-item ${currentFile === m.file ? "active" : ""}" href="${m.file}">${m.icon}<span>${m.label}</span></a>`).join("");
    const atual = bottomEl.querySelector(".active");
    if (atual) bottomEl.scrollLeft = atual.offsetLeft - (bottomEl.clientWidth - atual.offsetWidth) / 2;
  }
}

function toggleUnifiedAdminMenu(e) {
  e.stopPropagation();
  document.getElementById("unified-admin-menu")?.classList.toggle("hidden");
}
document.addEventListener("click", () => document.getElementById("unified-admin-menu")?.classList.add("hidden"));

function checkAuthSession(requireAuth = false, requireAdmin = false) {
  const parsed = getAuthCookie();
  currentUser = null;
  if (parsed) {
    try {
      const found = loadDB().usuarios.find(u =>
        usuarioEstaAtivo(u) &&
        (parsed.login && u.login.toLowerCase() === String(parsed.login).toLowerCase())
      );
      if (found) { currentUser = found; setAuthCookie({ id: found.id, login: found.login }, 180); }
    } catch {}
  }
  renderUnifiedChrome();
  applyBrandIdentity();
  const currentFile = getCurrentPageFile();
  if (requireAuth && !currentUser) { window.location.href = "index.html"; return false; }
  if (currentUser && !isAdmin() && Array.isArray(currentUser.allowedPages) && currentUser.allowedPages.length && !currentUser.allowedPages.includes(currentFile)) {
    window.location.replace(currentUser.allowedPages[0]);
    return false;
  }
  if (requireAdmin && !isAdmin()) { alert("Acesso restrito a administradores."); window.location.href = "index.html"; return false; }
  const body = document.body;
  body.classList.remove("guest-mode", "viewer-mode", "admin-mode", "no-create", "no-edit", "no-delete");
  const badge = document.getElementById("session-badge");
  const btnLogin = document.getElementById("btn-header-login");
  const btnLogout = document.getElementById("btn-header-logout");
  if (!currentUser) {
    body.classList.add("guest-mode");
    badge?.classList.add("hidden");
    btnLogin?.classList.remove("hidden");
    btnLogout?.classList.add("hidden");
  } else {
    body.classList.add(canWrite() ? "admin-mode" : "viewer-mode");
    const pwr = isAdmin() ? { criar: true, editar: true, excluir: true } : currentUser.poderes || {};
    if (!pwr.criar) body.classList.add("no-create");
    if (!pwr.editar) body.classList.add("no-edit");
    if (!pwr.excluir) body.classList.add("no-delete");
    if (badge) { badge.innerText = currentUser.nome; badge.classList.remove("hidden"); }
    btnLogin?.classList.add("hidden");
    btnLogout?.classList.remove("hidden");
    injectGlobalSearchButton();
    ensureSyncBadgeInHeader();
  }
  return true;
}

function abrirModalLogin(targetHref = null) {
  if (targetHref) pendingRedirectUrl = targetHref;
  document.getElementById("login-erro-msg")?.classList.add("hidden");
  const modal = document.getElementById("modal-login");
  if (!modal) { window.location.href = "index.html"; return; }
  document.getElementById("login-user-input").value = "";
  document.getElementById("login-pass-input").value = "";
  modal.classList.remove("hidden");
  setTimeout(() => document.getElementById("login-user-input").focus(), 80);
}

async function autenticarUsuario() {
  const login = document.getElementById("login-user-input").value.trim().toLowerCase();
  const senha = document.getElementById("login-pass-input").value;
  // O servidor confere a senha e libera o acesso à nuvem. Sem internet, vale a conferência local.
  try {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ login, senha })
    });
    if (res.status === 401) {
      const err = document.getElementById("login-erro-msg");
      err.innerText = "Usuário ou senha inválidos ou inativos.";
      err.classList.remove("hidden");
      return;
    }
    const data = await res.json();
    if (data.db && (bancoVazio(loadDB()) || Number(data.updatedAt) > (Number(getSyncMeta().updatedAt) || 0))) {
      persistMasterDB(normalizeDBStructure(data.db));
      await marcarSincronizado(data.updatedAt);
    }
  } catch {}
  const db = loadDB();
  const user = db.usuarios.find(u => usuarioEstaAtivo(u) && u.login.toLowerCase() === login && u.senha === senha);
  if (!user) {
    const err = document.getElementById("login-erro-msg");
    err.innerText = "Usuário ou senha inválidos ou inativos.";
    err.classList.remove("hidden");
    return;
  }
  if (user.primeiroAcesso) {
    const nova = (prompt("Primeiro acesso: defina uma nova senha (mín. 6 caracteres):") || "").trim();
    if (nova.length < 6 || nova === senha) return alert("Defina uma senha nova, com 6 ou mais caracteres, para entrar.");
    currentUser = user;
    user.senha = nova;
    user.primeiroAcesso = false;
    saveDB(db);
  }
  currentUser = user;
  const manter = document.getElementById("login-keep-logged");
  setAuthCookie({ id: user.id, login: user.login }, (!manter || manter.checked) ? 180 : 1);
  document.getElementById("modal-login").classList.add("hidden");
  const paginas = user.allowedPages || [];
  if (!isAdmin() && paginas.length && !paginas.includes("index.html")) return void (window.location.href = paginas[0]);
  if (pendingRedirectUrl && pendingRedirectUrl !== "index.html") return void (window.location.href = pendingRedirectUrl);
  checkAuthSession(false, false);
  if (typeof renderHomePage === "function") renderHomePage();
  pullFromCloud(true);
}

function fazerLogout() {
  currentUser = null;
  pendingRedirectUrl = null;
  clearAuthCookie();
  fetch("/api/logout", { method: "POST" }).catch(() => {}).finally(() => { window.location.href = "index.html"; });
}

function sessaoExpirada() {
  alert("Sua sessão no servidor expirou. Entre novamente.");
  clearAuthCookie();
  window.location.href = "index.html";
}
function toggleFormBox(id, forceOpen = null) {
  const el = document.getElementById(id);
  if (!el) return;
  if (forceOpen === true) el.classList.remove("hidden");
  else if (forceOpen === false) el.classList.add("hidden");
  else el.classList.toggle("hidden");
  if (!el.classList.contains("hidden")) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function applyBrandIdentity() {
  const db = loadDB();
  document.querySelectorAll(".brand-mark img").forEach(img => { img.src = db.siteIcon || "icon-192.png"; });
  document.querySelectorAll(".brand-text h1").forEach(el => { el.innerText = db.siteTitle || "PORTAL"; });
  document.querySelectorAll(".brand-text span").forEach(el => { el.innerText = db.siteSubtitle || "Gestão Patrimonial & Familiar"; });
  document.querySelectorAll(".hero-logo-pill img, .login-logo-img").forEach(img => { img.src = db.siteLogo || "logo.png"; });
}

/* ===== Peças de tela comuns (usadas pelas páginas já padronizadas) ===== */
const UI = {
  esc: v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),

  // UI.html`<b>${nome}</b>`: o que entra em ${} é sempre texto, nunca código
  Html: class { constructor(texto) { this.texto = texto; } toString() { return this.texto; } },
  html(partes, ...valores) {
    const um = v => v == null || v === false ? "" : v instanceof UI.Html ? v.texto : Array.isArray(v) ? v.map(um).join("") : UI.esc(v);
    return new UI.Html(partes.reduce((t, parte, i) => t + um(valores[i - 1]) + parte));
  },

  hoje: () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); },
  num: (v, un = "") => (Number(v) || 0).toLocaleString("pt-BR") + (un && ` ${un}`),

  // Números do topo: [título, valor, detalhe, cor]
  resumo(alvo, itens) {
    document.getElementById(alvo).innerHTML = itens.map(([titulo, valor, detalhe, cor]) =>
      UI.html`<div class="kpi-box"><span>${titulo}</span><strong style="${cor ? `color:var(--${cor})` : ""}">${valor}</strong><small>${detalhe}</small></div>`).join("");
  },

  // Opções de um select, mantendo a que estava escolhida. Cada opção é um texto ou [valor, texto]
  opcoes(id, lista, vazio) {
    const sel = document.getElementById(id), antes = sel.value;
    sel.innerHTML = [...(vazio === undefined ? [] : [["", vazio]]), ...lista].map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return UI.html`<option value="${v}">${t}</option>`; }).join("");
    if ([...sel.options].some(o => o.value === antes)) sel.value = antes;
  },

  // Tabela padrão. colunas: [título, registro => conteúdo, classe ("princ", "num")]. No celular vira lista.
  // leitura: a linha abre também para quem só consulta (use quando "abrir" não edita nada)
  tabela(alvo, { colunas, itens, vazio, abrir, leitura = false, limite = 60 }) {
    const caixa = document.getElementById(alvo), clicavel = abrir && (leitura || canWrite());
    if (!itens.length) { caixa.innerHTML = UI.html`<div class="empty-state">${vazio}</div>`; return; }
    const max = caixa._chave === itens.length ? caixa._max || limite : limite;
    caixa._chave = itens.length;
    caixa.innerHTML = UI.html`<div class="table-wrap"><table class="tabela"><thead><tr>${colunas.map(([t, , c]) => UI.html`<th class="${c || ""}">${t}</th>`)}</tr></thead><tbody>
      ${itens.slice(0, max).map(x => UI.html`<tr data-id="${x.id}" ${new UI.Html(clicavel ? 'tabindex="0" title="Toque para abrir"' : "")}>${colunas.map(([, conteudo, c]) => UI.html`<td class="${c || ""}">${conteudo(x)}</td>`)}</tr>`)}
      </tbody></table></div>${itens.length > max ? UI.html`<div style="text-align:center; margin-top:12px;"><button type="button" class="btn" data-mais>Mostrar mais (${itens.length - max})</button></div>` : ""}`;
    caixa.onclick = e => {
      if (e.target.closest("[data-mais]")) { caixa._max = max + 100; return UI.tabela(alvo, { colunas, itens, vazio, abrir, leitura, limite }); }
      const linha = !e.target.closest("button, a, input, summary") && e.target.closest("tr[tabindex]");
      if (linha) abrir(itens.find(x => String(x.id) === linha.dataset.id));
    };
    caixa.onkeydown = e => { if (e.key === "Enter" && e.target.matches("tr[tabindex]")) e.target.click(); };
  },

  // Abas: botões .aba com data-aba="x" mostram a seção data-painel="x"
  abas(id, aoTrocar) {
    const barra = document.getElementById(id);
    const ir = nome => {
      barra.querySelectorAll(".aba").forEach(b => b.setAttribute("aria-selected", b.dataset.aba === nome));
      document.querySelectorAll("[data-painel]").forEach(p => p.classList.toggle("hidden", p.dataset.painel !== nome));
      UI.centralizar(barra, barra.querySelector('[aria-selected="true"]'));
      if (aoTrocar) aoTrocar(nome);
    };
    barra.onclick = e => { const b = e.target.closest(".aba"); if (b) ir(b.dataset.aba); };
    ir((barra.querySelector('[aria-selected="true"]') || barra.querySelector(".aba")).dataset.aba);
    return ir;
  },

  // Este popup é o que está por cima? Serve para o Esc fechar um de cada vez
  porCima(fundo) {
    if ([...document.querySelectorAll(".visor, .editor")].some(v => v.getClientRects().length)) return false;
    return [...document.querySelectorAll(".modal-backdrop:not(.hidden)")].filter(m => m.getClientRects().length).pop() === fundo;
  },

  /* Popup de cadastro sobre um <form class="modal-card"> dentro de um .modal-backdrop.
     Os campos são lidos pelo atributo name. salvar(dados, id) devolve true para fechar; excluir(id) idem. */
  popup(id, { titulo, salvar, excluir, aoAbrir }) {
    const fundo = document.getElementById(id), form = fundo.querySelector("form"), btnExcluir = form.querySelector("[data-excluir]");
    let atual = null, salvando = false;
    const fechar = () => { if (!salvando) fundo.classList.add("hidden"); };
    const abrir = (registro, novo) => {
      if (!canWrite()) return alert("Seu perfil é apenas de visualização.");
      form.reset();
      atual = novo ? null : registro.id;
      [...form.elements].filter(c => c.name).forEach(c => {
        const v = registro[c.name];
        if (v === undefined || v === null) return;
        // valor antigo que saiu da lista de opções continua aparecendo
        if (c.tagName === "SELECT" && ![...c.options].some(o => o.value === String(v))) c.add(new Option(String(v), String(v)));
        c.value = v;
        if (c.type === "number") { c.step = c.dataset.passo ||= c.step || "1"; if (c.validity.stepMismatch) c.step = "any"; }
      });
      form.querySelector("h2").textContent = titulo(novo ? null : registro);
      if (btnExcluir) btnExcluir.classList.toggle("hidden", novo || !canDelete());
      if (aoAbrir) aoAbrir(registro, novo);
      fundo.classList.remove("hidden");
      form.scrollTop = 0;
    };
    form.onsubmit = async e => {
      e.preventDefault();
      if (salvando) return;
      const dados = {}, botao = form.querySelector("[type=submit]"), rotulo = botao.textContent;
      [...form.elements].filter(c => c.name).forEach(c => { dados[c.name] = c.type === "number" ? Number(c.value) || 0 : c.value.trim(); });
      // salvar pode demorar (envio de foto): o botão espera e o popup só fecha se deu certo
      salvando = true;
      let ok = false;
      try {
        ok = salvar(dados, atual, botao);
        if (ok instanceof Promise) { botao.disabled = true; botao.textContent = "Salvando..."; ok = await ok; }
      } finally { salvando = false; botao.disabled = false; botao.textContent = rotulo; }
      if (ok) fechar();
    };
    fundo.onclick = e => { if (e.target === fundo || e.target.closest("[data-fechar]")) fechar(); };
    if (btnExcluir) btnExcluir.onclick = () => { if (excluir(atual)) fechar(); };
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape" || e.defaultPrevented || fundo.classList.contains("hidden")) return;
      const maisOpcoes = document.getElementById("modal-quick-add"), naLista = maisOpcoes && !maisOpcoes.classList.contains("hidden");
      if (!naLista && !UI.porCima(fundo)) return;
      e.preventDefault();
      if (naLista) fecharQuickAdd(); else fechar();
    });
    return { novo: (valores = {}) => abrir(valores, true), editar: registro => registro && abrir(registro, false), fechar };
  },

  /* Janela montada na hora: detalhes, listas e formulários simples. Só existe uma; abrir outra troca o conteúdo.
     Com um <form> dentro, tocar fora não fecha, para não perder o que foi digitado.
     podeFechar: função que segura a janela aberta enquanto algo está sendo enviado. */
  janela(titulo, corpo, { larga = false, podeFechar = () => true } = {}) {
    let fundo = document.getElementById("ui-janela");
    if (!fundo) {
      fundo = document.createElement("div");
      fundo.id = "ui-janela";
      fundo.className = "modal-backdrop janela hidden";
      fundo.innerHTML = '<div class="modal-card" role="dialog" aria-modal="true"><div class="card-header"><h2></h2><button type="button" class="btn btn-txt" data-fechar>Fechar ✕</button></div><div id="ui-janela-corpo"></div></div>';
      document.body.appendChild(fundo);
      fundo.onclick = e => { if (e.target.closest("[data-fechar]") || (e.target === fundo && !fundo.querySelector("form"))) UI.fecharJanela(); };
      document.addEventListener("keydown", e => {
        if (e.key !== "Escape" || e.defaultPrevented || !UI.porCima(fundo)) return;
        e.preventDefault();
        UI.fecharJanela();
      });
    }
    fundo._podeFechar = podeFechar;
    fundo.firstChild.classList.toggle("larga", larga);
    fundo.querySelector("h2").textContent = titulo;
    document.getElementById("ui-janela-corpo").innerHTML = corpo;
    fundo.classList.remove("hidden");
    fundo.firstChild.scrollTop = 0;
  },
  janelaAberta: () => !!document.querySelector("#ui-janela:not(.hidden)"),
  fecharJanela() {
    const fundo = document.getElementById("ui-janela");
    if (!fundo || fundo.classList.contains("hidden") || !fundo._podeFechar()) return;
    fundo.classList.add("hidden");
    document.getElementById("ui-janela-corpo").innerHTML = ""; // para vídeo que esteja tocando
  },

  // Cartões com foto: Enter ou toque abre; botões, links e seletores de dentro funcionam sozinhos
  cartoes(alvo, abrir) {
    const caixa = typeof alvo === "string" ? document.getElementById(alvo) : alvo;
    caixa.onclick = e => { const c = !e.target.closest("button, a, select, label, input") && e.target.closest("[data-id]"); if (c) abrir(c.dataset.id); };
    caixa.onkeydown = e => { if (e.key === "Enter" && e.target.matches("[data-id]")) abrir(e.target.dataset.id); };
  },

  // Numa barra que desliza de lado, deixa o botão escolhido à vista
  centralizar(barra, botao) { if (botao) barra.scrollLeft = botao.offsetLeft - barra.offsetLeft - (barra.clientWidth - botao.offsetWidth) / 2; },

  // Botões de escolha rápida: lista de [valor, texto]
  pilulas(alvo, lista, atual, aoEscolher) {
    const caixa = document.getElementById(alvo);
    caixa.innerHTML = lista.map(([v, t]) => UI.html`<button type="button" class="pilula" data-v="${v}" aria-pressed="${String(v === atual)}">${t}</button>`).join("");
    caixa.onclick = e => { const b = e.target.closest(".pilula"); if (b) aoEscolher(b.dataset.v); };
    UI.centralizar(caixa, caixa.querySelector('[aria-pressed="true"]'));
  },

  // Anos que aparecem numa lista, do mais novo para o mais antigo
  anos: lista => [...new Set(lista.map(x => (x.data || "").slice(0, 4)).filter(Boolean))].sort().reverse(),

  // Grava ou atualiza um registro numa lista do banco
  gravar(lista, id, dados) {
    const db = loadDB();
    db[lista] = db[lista] || [];
    const i = db[lista].findIndex(x => String(x.id) === String(id));
    if (id != null && i < 0) { alert("Este registro foi excluído em outro aparelho."); return false; }
    if (i > -1) db[lista][i] = { ...db[lista][i], ...dados };
    else db[lista].unshift({ id: novoIdCadastro(lista), ...dados });
    return saveDB(db);
  },
  apagar(lista, id, pergunta = "Excluir este registro?") {
    if (!canDelete()) { alert("Sem permissão para excluir."); return false; }
    if (!confirm(pergunta)) return false;
    const db = loadDB();
    db[lista] = db[lista].filter(x => String(x.id) !== String(id));
    return saveDB(db);
  }
};

function fmtBRL(v) {
  return (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(iso) {
  if (!iso) return "";
  const p = String(iso).slice(0, 10).split("-");
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

function renderBars(elId, mapObj, fmtFn, color, emptyMsg) {
  const el = document.getElementById(elId);
  if (!el) return;
  const entries = Object.entries(mapObj).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    el.innerHTML = `<p style="color:var(--muted); font-size:0.83rem; margin:0;">${emptyMsg}</p>`;
    return;
  }
  const max = entries[0][1] || 1;
  el.innerHTML = entries.map(([k, v]) => `<div class="bar-row"><div class="bar-label"><span>${UI.esc(k)}</span><span>${fmtFn(v)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${(v / max * 100).toFixed(1)}%; background:${color};"></div></div></div>`).join("");
}

function getPriceStats(historico = [], fallbackPrice = 0) {
  const valid = (historico || []).filter(h => (Number(h.unit) || Number(h.total) || 0) > 0);
  if (!valid.length) return { ultimo: fallbackPrice, menor: fallbackPrice, menorLocal: "", media: fallbackPrice, variacaoPct: 0, count: 0 };
  const sorted = [...valid].sort((a, b) => (b.data || "").localeCompare(a.data || ""));
  const getVal = h => (Number(h.unit) > 0 ? Number(h.unit) : Number(h.total));
  const ultimo = getVal(sorted[0]);
  let menor = ultimo, menorLocal = sorted[0].fornecedor || "", soma = 0;
  sorted.forEach(h => {
    const v = getVal(h);
    soma += v;
    if (v < menor) { menor = v; menorLocal = h.fornecedor || ""; }
  });
  const anterior = sorted.length > 1 ? getVal(sorted[1]) : ultimo;
  return {
    ultimo,
    menor,
    menorLocal,
    media: soma / sorted.length,
    variacaoPct: anterior > 0 ? ((ultimo - anterior) / anterior) * 100 : 0,
    count: sorted.length
  };
}

function getRateioSummary(db) {
  const socios = db.rateioSocios || [];
  const resumo = {};
  const de = nome => resumo[nome] = resumo[nome] || { nome, devido: 0, pagoReembolsado: 0, saldo: 0, detalhes: [], recebidos: [] };
  socios.forEach(de);
  const regrasMap = {};
  (db.rateioRegras || []).forEach(r => { regrasMap[r.id] = r; });
  const etapaRegraMap = {};
  (db.etapas || []).forEach(e => { etapaRegraMap[e.nome] = e.rateioId || ""; });
  (db.compras || []).forEach(c => {
    const val = Number(c.valor) || 0;
    if (val <= 0) return;
    const regra = regrasMap[c.rateioId || etapaRegraMap[c.etapa] || ""];
    if (!regra?.cotas) return;
    Object.entries(regra.cotas).forEach(([socio, pct]) => {
      const p = Number(pct) || 0;
      if (p <= 0) return;
      de(socio);
      const cotaVal = val * (p / 100);
      resumo[socio].devido += cotaVal;
      resumo[socio].detalhes.push({ data: c.data, frente: c.etapa, desc: `${c.item} (${p}% de ${fmtBRL(val)})`, valor: cotaVal });
    });
  });
  (db.financas || []).filter(f => f.tipo === "Despesa" && f.rateioId).forEach(f => {
    const val = Number(f.valor) || 0;
    const regra = regrasMap[f.rateioId];
    if (!regra?.cotas || val <= 0) return;
    Object.entries(regra.cotas).forEach(([socio, pct]) => {
      const p = Number(pct) || 0;
      if (p <= 0) return;
      de(socio);
      const cotaVal = val * (p / 100);
      resumo[socio].devido += cotaVal;
      resumo[socio].detalhes.push({ data: f.data, frente: f.categoria, desc: `${f.descricao} (${p}% de ${fmtBRL(val)})`, valor: cotaVal });
    });
  });
  // Receita com participante informado é reembolso dele
  (db.financas || []).filter(f => f.tipo === "Receita" && f.participante && Number(f.valor) > 0).forEach(f => {
    const s = de(f.participante);
    s.pagoReembolsado += Number(f.valor);
    s.recebidos.push({ data: f.data, desc: f.descricao, valor: Number(f.valor) });
  });
  Object.values(resumo).forEach(item => { item.saldo = item.pagoReembolsado - item.devido; });
  return resumo;
}

/* Livro-caixa único: totais, extrato e painel usam a mesma lista, sem contar o mesmo dinheiro duas vezes.
   "espelho" = repetição de um lançamento que já conta em outra área. */
function montarLancamentos(db) {
  const l = [];
  const num = v => Number(v) || 0;
  const add = o => { if (o.valor > 0) l.push(o); };
  const chave = (data, valor) => `${data}|${num(valor).toFixed(2)}`;
  const contar = lista => lista.reduce((m, [d, v]) => m.set(chave(d, v), (m.get(chave(d, v)) || 0) + 1), new Map());
  const usar = (mapa, d, v) => { const k = chave(d, v), n = mapa.get(k) || 0; if (n) mapa.set(k, n - 1); return n > 0; };

  (db.compras || []).forEach(c => add({ id: c.id, origem: "OBRAS", area: "Obras", categoria: c.etapa || "Sem etapa", data: c.data, tipo: "Despesa", desc: c.item, obs: c.forn, forn: c.forn, valor: num(c.valor) }));

  const idsCompras = new Set((db.compras || []).map(c => String(c.id)));
  (db.pagamentosTrab || []).forEach(p => add({ id: p.id, origem: "EQUIPE", area: "Equipe", categoria: p.trabalhador, data: p.data, tipo: "Despesa", desc: p.servico || "Mão de obra", obs: p.obs, forn: p.trabalhador, valor: num(p.valor),
    espelho: !!(p.compraVinculadaId && idsCompras.has(String(p.compraVinculadaId))) }));

  (db.agua || []).forEach(x => add({ id: x.id, origem: "AGUA", area: "Água", categoria: x.origem || "Água", data: x.data, tipo: "Despesa", desc: x.litros ? `${x.litros} L` : "Abastecimento", obs: x.obs, forn: x.origem, valor: num(x.valor) }));
  (db.casa || []).forEach(x => add({ id: x.id, origem: "IMOVEIS", area: "Imóveis", categoria: x.tipo || "Casa", data: x.data, tipo: "Despesa", desc: x.descricao || x.desc || x.item || "Imóvel", obs: x.obs, valor: num(x.valor) }));

  // Pomar: a mesma compra costuma estar em "compras do pomar", no financeiro direto e no histórico da planta
  const noDireto = contar((db.financas || []).filter(f => f.tipo === "Despesa" && !f.origemEspelho && /pomar/i.test(f.categoria || "")).map(f => [f.data, f.valor]));
  (db.pomarCompras || []).forEach(x => add({ id: x.id, origem: "POMAR", area: "Pomar", categoria: x.categoria || "Pomar", data: x.data, tipo: "Despesa", desc: x.item, obs: x.fornecedor, forn: x.fornecedor, valor: num(x.valor),
    espelho: usar(noDireto, x.data, x.valor) }));
  const jaNoPomar = contar([...(db.pomarCompras || []).map(x => [x.data, x.valor])]);
  (db.plantas || []).forEach(p => (p.historico || []).forEach(h => add({ id: p.id, origem: "POMAR", area: "Pomar", categoria: p.nome, data: h.data || p.data, tipo: "Despesa", desc: h.tipo, obs: h.desc, valor: num(h.custo),
    espelho: usar(jaNoPomar, h.data || p.data, h.custo) })));

  const idsAbast = new Set((db.abastecimentos || []).map(x => String(x.id)));
  (db.abastecimentos || []).filter(v => !v.foraFin).forEach(v => add({ id: v.id, origem: "FROTA", area: "Frota", categoria: v.categoria || "Frota", data: v.data, tipo: "Despesa", desc: v.local || v.subtipo || "Frota", obs: v.obs, forn: v.local, veiculoId: v.veiculoId, valor: num(v.total) }));
  (db.frotaManutencoes || []).filter(m => !idsAbast.has(String(m.id))).forEach(m => add({ id: m.id, origem: "FROTA", area: "Frota", categoria: "Manutenção", data: m.data, tipo: "Despesa", desc: m.descricao || m.servico || "Manutenção", obs: m.obs, veiculoId: m.veiculoId, valor: num(m.valor) }));

  (db.financas || []).forEach(f => add({ id: f.id, canDelete: true, origem: "DIRETO", area: "Direto", categoria: f.categoria || "Sem categoria", data: f.data, tipo: f.tipo, desc: f.descricao, obs: f.obs, valor: num(f.valor),
    espelho: !!f.origemEspelho }));
  return l;
}

function getConsolidatedFinancials(db) {
  const porArea = { "Obras": 0, "Pomar": 0, "Água": 0, "Equipe": 0, "Imóveis": 0, "Frota": 0, "Direto": 0 };
  let receitas = 0;
  montarLancamentos(db).forEach(x => {
    if (x.espelho) return;
    if (x.tipo === "Receita") receitas += x.valor;
    else porArea[x.area] += x.valor;
  });
  const totalSaidas = Object.values(porArea).reduce((s, v) => s + v, 0);
  return { receitas, totalSaidas, saldo: receitas - totalSaidas, porArea };
}

function ensureQuickAddModal() {
  if (document.getElementById("modal-quick-add")) return;
  const modal = document.createElement("div");
  modal.id = "modal-quick-add";
  modal.className = "modal-backdrop hidden";
  modal.onclick = e => { if (e.target === modal) fecharQuickAdd(); };
  modal.innerHTML = `<div class="modal-card" style="max-width:520px;"><div class="card-header"><h2 id="quick-add-title">Opções da Lista</h2><button class="action-btn del-link" onclick="fecharQuickAdd()">Fechar X</button></div><div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:12px; margin-bottom:14px;"><div style="margin-bottom:8px;"><label id="quick-add-label">Nova opção</label><input type="text" id="quick-add-input" placeholder="Digite o nome..." onkeydown="if(event.key==='Enter') confirmarQuickAdd()"></div><div id="quick-add-extra" class="hidden" style="margin-bottom:8px;"><label id="quick-add-extra-label">Informação complementar</label><input type="text" id="quick-add-extra-input" placeholder="" onkeydown="if(event.key==='Enter') confirmarQuickAdd()"></div><button class="btn-primary" onclick="confirmarQuickAdd()">+ Adicionar e Selecionar</button></div><div id="quick-add-existing-list" style="max-height:240px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;"></div></div>`;
  document.body.appendChild(modal);
}

function fecharQuickAdd() {
  document.getElementById("modal-quick-add")?.classList.add("hidden");
  quickAddContext = null;
}

function renderQuickAddExistingList() {
  const listEl = document.getElementById("quick-add-existing-list");
  if (!listEl || !quickAddContext) return;
  const db = loadDB();
  const items = typeof quickAddContext.getItems === "function"
    ? (quickAddContext.getItems(db) || [])
    : (quickAddContext.listKey ? (db[quickAddContext.listKey] || []).map((val, idx) => ({ id: idx, label: val, value: val })) : []);
  listEl.innerHTML = items.length
    ? items.map((it, idx) => `<div style="display:flex; align-items:center; gap:6px; background:#fff; border:1px solid var(--border); border-radius:10px; padding:6px 8px;"><input type="text" id="qa-edit-inp-${idx}" value="${String(it.label).replace(/"/g, "&quot;")}" style="padding:6px 8px; font-size:0.84rem; border-radius:8px;"><button type="button" class="action-btn" style="color:var(--forest);" onclick="salvarEdicaoQuickAdd(${idx})">Salvar</button><button type="button" class="action-btn del-link" onclick="excluirItemQuickAdd(${idx})">X</button></div>`).join("")
    : `<div style="font-size:0.8rem; color:var(--muted); padding:8px;">Nenhuma opção cadastrada.</div>`;
}

function abrirQuickAdd(opts) {
  if (!canWrite()) return alert("Sem permissão para editar listas.");
  ensureQuickAddModal();
  quickAddContext = opts;
  document.getElementById("quick-add-title").innerText = opts.title || "Opções da Lista";
  document.getElementById("quick-add-label").innerText = opts.label || "Nova opção";
  const inp = document.getElementById("quick-add-input");
  inp.value = "";
  inp.placeholder = opts.placeholder || "Digite aqui...";
  const extraBox = document.getElementById("quick-add-extra");
  const extraInp = document.getElementById("quick-add-extra-input");
  if (opts.extraLabel) {
    document.getElementById("quick-add-extra-label").innerText = opts.extraLabel;
    extraInp.value = "";
    extraInp.placeholder = opts.extraPlaceholder || "";
    extraBox.classList.remove("hidden");
  } else extraBox.classList.add("hidden");
  renderQuickAddExistingList();
  document.getElementById("modal-quick-add").classList.remove("hidden");
  setTimeout(() => inp.focus(), 60);
}

function confirmarQuickAdd() {
  if (!quickAddContext) return;
  const val = document.getElementById("quick-add-input").value.trim();
  const extraVal = document.getElementById("quick-add-extra-input").value.trim();
  if (!val) return alert("Digite um valor.");
  const db = loadDB();
  let selectedValue = val;
  if (typeof quickAddContext.onSave === "function") {
    const res = quickAddContext.onSave(db, val, extraVal);
    if (res === false) return;
    if (typeof res === "string") selectedValue = res;
  } else if (quickAddContext.listKey) {
    db[quickAddContext.listKey] = db[quickAddContext.listKey] || [];
    if (!db[quickAddContext.listKey].includes(val)) db[quickAddContext.listKey].push(val);
  }
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === "function") quickAddContext.onAfterRender(db);
  if (quickAddContext.selectId) {
    const sel = document.getElementById(quickAddContext.selectId);
    if (sel) sel.value = selectedValue;
  }
  fecharQuickAdd();
}

function salvarEdicaoQuickAdd(idx) {
  if (!quickAddContext) return;
  const novoNome = document.getElementById(`qa-edit-inp-${idx}`)?.value.trim();
  if (!novoNome) return;
  const db = loadDB();
  if (typeof quickAddContext.onEdit === "function") {
    const items = quickAddContext.getItems(db);
    if (quickAddContext.onEdit(db, items[idx], novoNome) === false) return;
  } else if (quickAddContext.listKey) db[quickAddContext.listKey][idx] = novoNome;
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === "function") quickAddContext.onAfterRender(db);
  renderQuickAddExistingList();
}

function excluirItemQuickAdd(idx) {
  if (!quickAddContext || !canDelete()) return alert("Sem permissão para excluir.");
  if (!confirm("Excluir esta opção?")) return;
  const db = loadDB();
  if (typeof quickAddContext.onDelete === "function") {
    const items = quickAddContext.getItems(db);
    if (quickAddContext.onDelete(db, items[idx]) === false) return;
  } else if (quickAddContext.listKey) db[quickAddContext.listKey].splice(idx, 1);
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === "function") quickAddContext.onAfterRender(db);
  renderQuickAddExistingList();
}
async function exportBackup() {
  if (!isAdmin()) return;
  const idbData = await loadFromIndexedDB();
  const db = idbData ? normalizeDBStructure(idbData) : loadDB();
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${new Date().toISOString().slice(0, 10).replace(/-/g, "_")}_PORTAL_BACKUP.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

function triggerGlobalRestore() {
  let inp = document.getElementById("global-import-json");
  if (!inp) {
    inp = document.createElement("input");
    inp.type = "file";
    inp.id = "global-import-json";
    inp.accept = ".json, application/json";
    inp.className = "hidden";
    inp.onchange = importBackup;
    document.body.appendChild(inp);
  }
  inp.value = "";
  inp.click();
}

function importBackup(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = async e => {
    try {
      const bruto = JSON.parse(e.target.result);
      if (!(bruto.usuarios || []).some(u => u.role === "admin" && u.senha && u.ativo !== false)) {
        return alert("Arquivo sem administrador ativo com senha. Nada foi alterado.");
      }
      persistMasterDB(normalizeDBStructure(bruto));
      setSyncMeta({ updatedAt: Math.max(Date.now(), (Number(getSyncMeta().base) || 0) + 1) }); // sem "base": substitui a nuvem de propósito
      const enviado = await pushToCloudNow();
      alert(enviado ? "Backup restaurado e enviado para a nuvem. Entre novamente."
                    : "Backup restaurado só neste aparelho. O envio para a nuvem falhou.");
      clearAuthCookie();
      window.location.href = "index.html";
    } catch { alert("Arquivo JSON inválido."); }
  };
  r.readAsText(file);
}

async function uploadDataUrlToR2(dataUrl) {
  try {
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ dataUrl })
    });
    const data = await res.json();
    if (data && data.ok && data.url) return data.url;
  } catch {}
  return dataUrl;
}

function compressImageFile(file, maxW = 1920, quality = 0.90) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(await uploadDataUrlToR2(canvas.toDataURL("image/jpeg", quality)));
      };
      img.onerror = () => { alert(`Não consegui abrir a foto ${file.name}. Salve como JPG ou PNG e tente de novo.`); resolve(""); };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function readImagePreserveAlpha(file, maxW = 1000) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        resolve(await uploadDataUrlToR2(canvas.toDataURL("image/png")));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function assignFilesToInput(input, newFiles) {
  if (!input || !newFiles?.length) return;
  const dt = new DataTransfer();
  if (input.multiple && input.files?.length) Array.from(input.files).forEach(f => dt.items.add(f));
  (input.multiple ? newFiles : [newFiles[0]]).forEach(f => dt.items.add(f));
  input.files = dt.files;
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

function initImagePasteSupport() {
  document.querySelectorAll('input[type="file"][accept*="image"]').forEach(inp => {
    if (inp.dataset.pasteEnhanced === "1") return;
    inp.dataset.pasteEnhanced = "1";
    const box = document.createElement("div");
    box.className = "paste-photo-box";
    box.tabIndex = 0;
    inp.parentNode.insertBefore(box, inp);
    box.appendChild(inp);
    const hint = document.createElement("div");
    hint.className = "paste-photo-hint";
    hint.innerHTML = '<span>Pressione <span class="paste-kbd">Ctrl + V</span> para colar imagem</span>';
    box.appendChild(hint);
    box.addEventListener("click", () => { activePasteFileInput = inp; });
  });
}

document.addEventListener("paste", e => {
  const cd = e.clipboardData;
  if (!cd?.items) return;
  const imgFiles = [];
  for (let i = 0; i < cd.items.length; i++) {
    const it = cd.items[i];
    if (it.kind === "file" && it.type.startsWith("image/")) {
      const f = it.getAsFile();
      if (f) imgFiles.push(new File([f], `ctrlv_${Date.now()}_${i}.png`, { type: f.type }));
    }
  }
  if (!imgFiles.length) return;
  let target = activePasteFileInput;
  if (!target || target.offsetParent === null) {
    target = Array.from(document.querySelectorAll('input[type="file"][accept*="image"]')).find(el => el.offsetParent !== null) || null;
  }
  if (!target) return;
  e.preventDefault();
  assignFilesToInput(target, imgFiles);
});
document.addEventListener("DOMContentLoaded", initImagePasteSupport);

function getSyncMeta() {
  try { return JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{"updatedAt":0}'); }
  catch { return { updatedAt: 0 }; }
}

function setSyncMeta(meta) {
  try { localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta)); } catch {}
}

function ensureSyncBadgeInHeader() {
  const actions = document.querySelector(".header-actions");
  if (!actions || document.getElementById("cloud-sync-badge")) return;
  const pill = document.createElement("button");
  pill.id = "cloud-sync-badge";
  pill.type = "button";
  pill.className = "sync-pill auth-only local-only";
  pill.innerText = "Sync";
  pill.onclick = () => pullFromCloud(false);
  actions.insertBefore(pill, actions.firstChild);
}

function setSyncStatusUI(state, text) {
  const pill = document.getElementById("cloud-sync-badge");
  if (!pill) return;
  pill.classList.remove("synced", "syncing", "local-only", "error");
  pill.classList.add(state);
  pill.innerText = text;
}

let atualizarDepois = null;
function refreshActivePageViews() {
  clearTimeout(atualizarDepois);
  // Com um popup aberto, a tela só é refeita depois que ele fechar, para não mexer no que está sendo digitado
  if ([...document.querySelectorAll(".modal-backdrop:not(.hidden)")].some(m => m.getClientRects().length)) {
    atualizarDepois = setTimeout(refreshActivePageViews, 1500);
    return;
  }
  [
    "renderHomePage", "renderAllObras", "renderAllCadastros", "renderAllAgua",
    "renderAllEquipe", "renderAllImoveis", "renderAllPomar", "renderAllFrota",
    "renderAllSaude", "renderAllFinanceiro", "renderAllIdeias", "renderAllEnergia"
  ].forEach(fn => { if (typeof window[fn] === "function") window[fn](); });
}

/* Dois aparelhos ao mesmo tempo
   meta.updatedAt: última alteração feita aqui. meta.base: versão da nuvem de onde este aparelho partiu.
   Se a nuvem andou desde então, as duas versões são unidas registro a registro, em vez de uma apagar a outra. */
const igualJson = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);

function mesclar(base, meu, dele) {
  if (igualJson(meu, dele) || igualJson(dele, base)) return meu;
  if (igualJson(meu, base) || meu === undefined) return dele;
  if (dele === undefined) return meu;
  const objeto = v => !!v && typeof v === "object" && !Array.isArray(v);
  if (objeto(meu) && objeto(dele)) {
    const b = objeto(base) ? base : {}, out = {};
    new Set([...Object.keys(dele), ...Object.keys(meu)]).forEach(k => {
      const v = mesclar(b[k], meu[k], dele[k]);
      if (v !== undefined) out[k] = v;
    });
    return out;
  }
  if (Array.isArray(meu) && Array.isArray(dele)) {
    // cada item é reconhecido pelo id (ou pelo conteúdo, quando não tem id); repetidos recebem um número de ordem
    const indexar = lista => {
      const vistos = {}, mapa = new Map();
      (Array.isArray(lista) ? lista : []).forEach(x => {
        const c = objeto(x) && x.id !== undefined ? `id:${x.id}` : JSON.stringify(x);
        vistos[c] = (vistos[c] || 0) + 1;
        mapa.set(`${c}|${vistos[c]}`, x);
      });
      return mapa;
    };
    const b = indexar(base), m = indexar(meu), d = indexar(dele);
    return [...[...d.keys()].filter(k => !m.has(k)), ...m.keys()]
      .map(k => mesclar(b.get(k), m.get(k), d.get(k))).filter(x => x !== undefined);
  }
  return meu; // o mesmo campo mudou nos dois lados: vale o deste aparelho
}

const temPendencia = meta => meta.base !== undefined && meta.updatedAt !== meta.base;

async function marcarSincronizado(versao, db = loadDB()) {
  setSyncMeta({ updatedAt: versao, base: versao });
  await saveToIndexedDB(db, BASE_KEY);
}

async function receberDaNuvem(data) {
  const nuvem = normalizeDBStructure(data.db), versao = Number(data.updatedAt) || 0;
  const base = await loadFromIndexedDB(BASE_KEY);
  const pendente = temPendencia(getSyncMeta());
  if (pendente) {
    const uniao = mesclar(base || {}, loadDB(), nuvem);
    uniao.auditLog = (uniao.auditLog || []).sort((a, b) => String(b.iso || "").localeCompare(String(a.iso || ""))).slice(0, 1000);
    persistMasterDB(normalizeDBStructure(uniao));
    setSyncMeta({ updatedAt: Math.max(Date.now(), versao + 1), base: versao });
    await saveToIndexedDB(nuvem, BASE_KEY);
    reagendarEnvio();
  } else {
    persistMasterDB(nuvem);
    await marcarSincronizado(versao, nuvem);
    setSyncStatusUI("synced", "Sincronizado");
  }
  refreshActivePageViews();
}

let baixando = null;
function pullFromCloud(silent = true) {
  baixando = baixando || puxarDaNuvem(silent).finally(() => { baixando = null; });
  return baixando;
}

async function puxarDaNuvem(silent) {
  if (!isLoggedIn()) return false;
  if (bancoVazio(loadDB())) setSyncMeta({ updatedAt: 0 });
  ensureSyncBadgeInHeader();
  if (!silent) setSyncStatusUI("syncing", "Sincronizando...");
  try {
    const { base } = getSyncMeta();
    const res = await fetch("/api/sync" + (base ? `?desde=${base}` : ""), { method: "GET", cache: "no-store" });
    if (res.status === 401) { sessaoExpirada(); return false; }
    const data = await res.json();
    if (!data.igual && (data.empty || !data.db)) { if (canWrite()) await pushToCloudNow(); return true; }
    const meta = getSyncMeta(), cloudTs = Number(data.updatedAt) || 0;
    const local = Number(meta.base !== undefined ? meta.base : meta.updatedAt) || 0;
    if (!data.igual && cloudTs > local) await receberDaNuvem(data);
    else if ((temPendencia(meta) || (meta.base === undefined && local > cloudTs)) && canWrite()) await pushToCloudNow();
    else {
      if (meta.base === undefined) await marcarSincronizado(cloudTs);
      setSyncStatusUI("synced", "Sincronizado");
    }
    return true;
  } catch { setSyncStatusUI("error", "Offline"); return false; }
}

// Ao voltar para a página ou recuperar a internet, confere a nuvem antes de qualquer gravação
let ultimaConferencia = Date.now();
function conferirNuvem() {
  if (document.hidden || !isLoggedIn() || Date.now() - ultimaConferencia < 5000) return;
  ultimaConferencia = Date.now();
  pullFromCloud(true);
}
document.addEventListener("visibilitychange", conferirNuvem);
window.addEventListener("focus", conferirNuvem);
window.addEventListener("online", () => { if (isLoggedIn()) pullFromCloud(true); });

function bancoVazio(db) {
  return ["compras", "financas", "etapas", "saudeExames"].every(k => !(db[k] || []).length) &&
    (db.usuarios || []).every(u => u.login === "setup" || u.login === "viewer");
}

function reagendarEnvio() {
  clearTimeout(syncPushTimer);
  syncPushTimer = setTimeout(() => pushToCloudNow(), 1500);
}

async function pushToCloudNow() {
  if (!canWrite()) return false;
  if (syncInFlight) { reagendarEnvio(); return false; }
  const db = loadDB();
  if (bancoVazio(db)) return false;
  syncInFlight = true;
  setSyncStatusUI("syncing", "Enviando...");
  try {
    const { updatedAt, base } = getSyncMeta(), ts = Number(updatedAt) || Date.now();
    const res = await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ updatedAt: ts, base, updatedBy: currentUser.login, db })
    });
    if (res.status === 401) { sessaoExpirada(); return false; }
    // Outro aparelho gravou antes: une as duas versões e envia de novo
    if (res.status === 409) { await receberDaNuvem(await res.json()); return true; }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data.ok === false) throw new Error("Envio recusado");
    const versao = data.updatedAt || ts, gravado = data.db ? normalizeDBStructure(data.db) : db;
    if ((Number(getSyncMeta().updatedAt) || ts) > ts) {
      setSyncMeta({ ...getSyncMeta(), base: versao });
      await saveToIndexedDB(gravado, BASE_KEY);
      reagendarEnvio();
    } else {
      persistMasterDB(gravado);
      await marcarSincronizado(versao, gravado);
      setSyncStatusUI("synced", "Sincronizado");
    }
    return true;
  } catch {
    setSyncStatusUI("error", "Erro Sync");
    return false;
  } finally {
    syncInFlight = false;
  }
}

function scheduleCloudPush() {
  if (!canWrite()) return;
  const meta = getSyncMeta();
  setSyncMeta({ ...meta, updatedAt: Math.max(Date.now(), (Number(meta.base) || 0) + 1) });
  setSyncStatusUI("syncing", "Salvando...");
  if (syncPushTimer) clearTimeout(syncPushTimer);
  syncPushTimer = setTimeout(() => { pushToCloudNow(); }, 700);
}

function getStorageUsageStats() {
  try {
    const mb = new Blob([JSON.stringify(loadDB())]).size / (1024 * 1024);
    return { mb, pctLocal: Math.min(100, Math.round((mb / 25) * 100)) };
  } catch { return { mb: 0, pctLocal: 0 }; }
}

function getSmartAlerts(db) {
  const today = new Date().toISOString().slice(0, 10);
  const pend = (db.pendenciasObra || []).filter(p => p.status !== "Resolvida");
  const atras = pend.filter(p => p.prazo && p.prazo < today);
  if (atras.length) return [{ level: "danger", icon: "⚠️", text: `${atras.length} pendência(s) com prazo vencido`, href: "obras.html", action: "Ver" }];
  if (pend.length) return [{ level: "warn", icon: "📌", text: `${pend.length} pendência(s) em aberto`, href: "obras.html", action: "Abrir" }];
  return [{ level: "ok", icon: "✅", text: "Nenhuma pendência crítica em aberto.", href: "obras.html", action: "Obras" }];
}

function injectGlobalSearchButton() {
  const actions = document.querySelector(".header-actions");
  if (!actions || document.getElementById("btn-global-search")) return;
  const btn = document.createElement("button");
  btn.id = "btn-global-search";
  btn.type = "button";
  btn.className = "cmd-search-btn auth-only";
  btn.innerHTML = 'Buscar <span class="cmd-kbd">Ctrl+K</span>';
  btn.onclick = () => abrirBuscaGlobal();
  actions.insertBefore(btn, actions.firstChild);
}

function abrirBuscaGlobal() {
  if (!isLoggedIn()) return;
  let modal = document.getElementById("modal-global-search");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "modal-global-search";
    modal.className = "modal-backdrop hidden";
    modal.onclick = e => { if (e.target === modal) modal.classList.add("hidden"); };
    modal.innerHTML = `<div class="modal-card" style="max-width:660px;"><div class="card-header"><h2>Busca Global</h2><button class="action-btn del-link" onclick="document.getElementById('modal-global-search').classList.add('hidden')">Esc X</button></div><input type="text" id="global-search-input" placeholder="Pesquisar em compras, RDO, produtos, ideias, equipe..." oninput="runGlobalSearch(this.value)" style="margin-bottom:12px;"><div id="global-search-results" style="max-height:55vh; overflow-y:auto;"></div></div>`;
    document.body.appendChild(modal);
  }
  modal.classList.remove("hidden");
  const inp = document.getElementById("global-search-input");
  inp.value = "";
  document.getElementById("global-search-results").innerHTML = "";
  setTimeout(() => inp.focus(), 60);
}

function runGlobalSearch(query) {
  const el = document.getElementById("global-search-results");
  const q = (query || "").trim().toLowerCase();
  if (!el || !q) return;
  const db = loadDB(), hits = [];
  (db.compras || []).forEach(c => {
    if (`${c.item || ""} ${c.forn || ""} ${c.etapa || ""}`.toLowerCase().includes(q)) {
      hits.push({ area: "Compra", title: `${c.item} (${fmtBRL(c.valor)})`, sub: `${formatDate(c.data)} ${c.etapa || ""}`, href: "obras.html" });
    }
  });
  (db.rdo || []).forEach(r => {
    if (`${r.frente || ""} ${r.atividades || ""} ${r.equipe || ""}`.toLowerCase().includes(q)) {
      hits.push({ area: "RDO", title: `${r.frente} ${formatDate(r.data)}`, sub: String(r.atividades || "").slice(0, 80), href: "obras.html" });
    }
  });
  (db.ideias || []).forEach(i => {
    if (`${i.titulo || ""} ${i.categoria || ""} ${i.desc || ""}`.toLowerCase().includes(q)) {
      hits.push({ area: "Ideia", title: i.titulo, sub: i.categoria, href: "ideias.html" });
    }
  });
  (db.produtos || []).forEach(p => {
    if (`${p.nome || ""} ${p.marca || ""}`.toLowerCase().includes(q)) {
      hits.push({ area: "Produto", title: `${p.nome} (${fmtBRL(p.preco)})`, sub: p.categoria, href: "cadastros.html" });
    }
  });
  el.innerHTML = hits.length
    ? hits.slice(0, 30).map(h => `<a class="cmd-result-item" href="${h.href}"><div><strong>${h.title}</strong><div style="font-size:0.75rem;color:var(--muted)">${h.sub}</div></div><span class="cmd-tag">${h.area}</span></a>`).join("")
    : `<div class="empty-state">Nenhum resultado.</div>`;
}

document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && isLoggedIn()) {
    e.preventDefault();
    abrirBuscaGlobal();
  }
});

if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

window.addEventListener("DOMContentLoaded", async () => {
  const idbData = await loadFromIndexedDB();
  if (idbData) {
    memoryDBCache = normalizeDBStructure(idbData);
    refreshActivePageViews();
  }
  if (isLoggedIn()) pullFromCloud(true);
});
