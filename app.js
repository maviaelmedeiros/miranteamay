const SEED_BACKUP_DB = {
  siteLogo: "logo.png",
  siteIcon: "icon-192.png",
  siteTitle: "MIRANTE AMAY",
  siteSubtitle: "Refúgio • Serra João do Vale • RN",
  galleryCarousel: [
    { id: "car_1", src: "assets/serra-panorama.jpg", titulo: "Horizonte Panorâmico da Serra João do Vale", subtitulo: "Vista ampla a partir do platô em manhã de céu aberto" },
    { id: "car_2", src: "assets/serra-vale.jpg", titulo: "Encostas & Vales Preservados", subtitulo: "Vegetação serrana, relevo recortado e acesso pela serra" },
    { id: "car_3", src: "assets/serra-arcoiris.jpg", titulo: "Arco-íris no Fim de Tarde", subtitulo: "Clima ameno e chuvas finas sobre o platô verde" }
  ],
  usuarios: [
    { id: 1, nome: "Mavi (Administrador)", login: "mavi", senha: "8892", role: "admin" },
    { id: 2, nome: "Família / Visualização", login: "familia", senha: "1234", role: "viewer" },
    { id: 3, nome: "Sidney (Arquiteto)", login: "sidney", senha: "1234", role: "custom", allowedPages: ["obras.html", "ideias.html"], poderes: { criar: true, editar: true, excluir: false, financeiro: false } }
  ],
  etapas: [
    { nome: "Cisterna 54.000L & Captação Pluvial", orcamento: 0, pct: 0, rateioId: "rat_mavi_100", checklist: [] },
    { nome: "Casa Principal no Platô", orcamento: 85000, pct: 15, rateioId: "rat_mavi_100", checklist: [] },
    { nome: "Terraplanagem & Infraestrutura de Acesso", orcamento: 18000, pct: 85, rateioId: "rat_mavi_100", checklist: [] },
    { nome: "Cercamento, Broca & Limpeza de Área", orcamento: 10000, pct: 90, rateioId: "rat_mavi_100", checklist: [] },
    { nome: "Rede Hídrica, Caixas d'Água & Irrigação", orcamento: 8000, pct: 80, rateioId: "rat_mavi_100", checklist: [] },
    { nome: "Instalação de Energia Elétrica", orcamento: 3000, pct: 70, rateioId: "rat_mavi_100", checklist: [] }
  ],
  galeriaEtapas: [], cronologiaPosts: [],
  gpsPoints: [{ id: 1, nome: "Mirante Amay • Estrada Chã do Cajueiro", lat: -5.9735, lon: -36.9942 }],
  fornecedores: [],
  fornGrupos: ["Construção Civil", "Energia Solar & Elétrica", "Frota & Oficina", "Outros Serviços", "Pomar & Agrofloresta", "Recursos Hídricos / Pipa"],
  produtos: [], carros: [],
  veicTipos: ["100% Elétrico (kWh)", "Diesel (Litros)", "Gasolina / Etanol (Litros)", "Híbrido (Litros + kWh)"],
  veicCategorias: ["⚡ Recarga Elétrica / Wallbox", "⛽ Abastecimento Diesel / Combustível", "🔧 Revisão & Manutenção Mecânica", "🛡️ Seguro Veicular", "📄 IPVA / Licenciamento / Taxas", "🛞 Pneus, Alinhamento & Suspensão", "🏕️ Acessórios Overland / Equipamentos", "🧼 Lavagem, Estética & Estacionamento", "🚨 Multas / Pedágios / Outros"],
  familia: [], famPapeis: ["Titular", "Cônjuge", "Filho(a)", "Familiar"],
  aguaOrigens: ["CAERN (Adutora / Fatura)", "Carro-Pipa Avulso", "Associação Comunitária Chã do Cajueiro", "Captação Chuva (Cisterna 120.000L)"],
  imoveisLista: ["Mirante Amay • Chã do Cajueiro (Serra João do Vale - RN)", "Apartamento Mossoró - RN", "Usina Solar Triunfo Potiguar - RN"],
  pomarSetores: ["Pomar Principal (Gotejamento)", "Talhão Café (Sombrite 50%)", "Cajueiral Serra (BRS 226 / CCP 76)", "Horta & Frutíferas Diversas"],
  finCategorias: ["Investimentos / Aquisição Rural", "Documentação & Cartório", "Rateio Sócios / Reembolsos", "Venda de Lotes / Receitas", "Doações & Comunidade", "Moradia & Contas Fixas", "Alimentação & Supermercado", "Educação & Filhos", "Saúde & Bem-estar", "Lazer & Expedições"],
  trabalhadores: [], rdo: [], compras: [], plantas: [], agua: [], pagamentosTrab: [], casa: [], abastecimentos: [], saudeRegistros: [], vacinas: {}, financas: [], ideias: [], orcamentosItens: [], orcamentosPropostas: [], auditLog: [],
  pomarStatusLista: ["🌱 Recém-plantada / Adaptação", "🌿 Desenvolvimento Vegetativo", "🌸 Floração", "🥭 Frutificação / Colheita", "🩺 Em Tratamento / Poda"],
  pomarManejoTipos: ["Adubação Orgânica / Química", "Poda de Formação / Limpeza", "Irrigação / Gotejamento", "Controle Fitossanitário", "Coroamento & Cobertura Morta", "Colheita / Avaliação"],
  trabVinculos: ["Fixo Mensal", "Diária / Empreita", "Empreita / Serviço", "Consultoria Técnica"],
  casaTipos: ["Manutenção Preventiva", "Reparo Corretivo", "Energia / Conta Fixa", "Internet / Starlink", "Imposto / Taxa Patrimonial", "Equipamento / Ferramenta"],
  saudeTipos: ["Consulta Médica", "Exame Laboratorial", "Exame de Imagem", "Prescrição / Receita", "Biometria / Medidas", "Internação / Procedimento"],
  vacinasLista: ["BCG", "Hepatite B", "Penta / DTP", "VIP / VOP (Poliomielite)", "Rotavírus", "Pneumocócica 10/13", "Meningocócica C / ACWY", "Febre Amarela", "Tríplice Viral (SCR)", "Varicela", "Hepatite A", "HPV", "Influenza (Gripe)", "COVID-19", "dTpa (Tétano/Difteria)"],
  rateioSocios: ["Mavi", "Jedson", "Judson", "Manel", "Gleydson"],
  rateioRegras: [
    { id: "rat_mavi_100", nome: "Exclusivo Mavi (100%)", cotas: { Mavi: 100 } },
    { id: "rat_mirante_4", nome: "Rateio Mirante (Mavi 30% • Manel 25% • Jedson 25% • Judson 20%)", cotas: { Mavi: 30, Manel: 25, Jedson: 25, Judson: 20 } },
    { id: "rat_igual_4", nome: "Rateio Igualitário 4 Partes (25% cada)", cotas: { Mavi: 25, Manel: 25, Jedson: 25, Judson: 25 } }
  ],
  pendenciasObra: [], listaComprasObra: [], sobrasObra: [],
  prodCategorias: ["Construção Básica", "Hidráulica", "Elétrica", "Tintas & Acabamentos", "Madeira & Cobertura", "Ferramentas & EPI"],
  servUnidades: ["Hora", "Diária", "Metro Linear", "Metro Quadrado (m²)", "Empreita / Fechado", "Mensal"],
  servicosCatalogo: [],
  sanguesLista: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
};

const STORAGE_KEY = 'mirante_amay_master_db';
const SESSION_KEY = 'mirante_amay_session';
const COOKIE_SESSION_NAME = 'mirante_amay_auth';
const LEGACY_KEYS = ['mirante_amay_db_v5', 'mirante_amay_db_v4', 'mirante_amay_db_v3', 'mirante_amay_db_v2', 'mirante_amay_db_v1'];
const IDB_NAME = 'MiranteAmayHighResDB';
const IDB_STORE = 'master_store';

let currentUser = null;
let pendingRedirectUrl = null;
let quickAddContext = null;
let memoryDBCache = null;

function openHighResIDB() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) return reject(new Error('IndexedDB indisponível'));
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const idb = e.target.result;
      if (!idb.objectStoreNames.contains(IDB_STORE)) idb.createObjectStore(IDB_STORE);
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = (e) => reject(e.target.error);
  });
}

async function saveToIndexedDB(db) {
  try {
    const idb = await openHighResIDB();
    return await new Promise((resolve) => {
      const tx = idb.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(db, STORAGE_KEY);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch { return false; }
}

async function loadFromIndexedDB() {
  try {
    const idb = await openHighResIDB();
    return await new Promise((resolve) => {
      const tx = idb.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(STORAGE_KEY);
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
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }
}

const PORTAL_MODULES = [
  { file: 'index.html', icon: '🏡', label: 'Início', target: 'home' },
  { file: 'obras.html', icon: '🏗️', label: 'Obras', target: 'obra' },
  { file: 'ideias.html', icon: '💡', label: 'Ideias', target: 'ideias' },
  { file: 'pomar.html', icon: '🌱', label: 'Pomar', target: 'pomar' },
  { file: 'agua.html', icon: '💧', label: 'Água', target: 'agua' },
  { file: 'equipe.html', icon: '👷', label: 'Equipe', target: 'equipe' },
  { file: 'imoveis.html', icon: '🏠', label: 'Imóveis', target: 'imoveis' },
  { file: 'frota.html', icon: '🚙', label: 'Frota', target: 'veiculos' },
  { file: 'saude.html', icon: '🩺', label: 'Saúde', target: 'saude' },
  { file: 'financeiro.html', icon: '💰', label: 'Financeiro', target: 'financas' },
  { file: 'cadastros.html', icon: '⚙️', label: 'Cadastros', target: 'cadastros' }
];

const PAGE_ROUTES = Object.fromEntries(PORTAL_MODULES.map(m => [m.target, m.file]));

const DEFAULT_CAROUSEL = [
  { id: 'car_1', src: 'assets/serra-panorama.jpg', titulo: 'Horizonte Panorâmico da Serra João do Vale', subtitulo: 'Vista ampla a partir do platô em manhã de céu aberto' },
  { id: 'car_2', src: 'assets/serra-vale.jpg', titulo: 'Encostas & Vales Preservados', subtitulo: 'Vegetação serrana, relevo recortado e acesso pela serra' },
  { id: 'car_3', src: 'assets/serra-arcoiris.jpg', titulo: 'Arco-íris no Fim de Tarde', subtitulo: 'Clima ameno e chuvas finas sobre o platô verde' }
];

const DEFAULT_PORTAL_GROUPS = [
  { id: 'grp_obra', icon: '🏗️', titulo: 'Obras', desc: 'Etapas com rateio, projeto arquitetônico, RDO, compras e orçamentos.', target: 'obra', img: 'assets/serra-arcoiris.jpg' },
  { id: 'grp_ideias', icon: '💡', titulo: 'Ideias', desc: 'Banco de inspirações visuais, vídeos e links de referência para o projeto.', target: 'ideias', img: 'assets/serra-panorama.jpg' },
  { id: 'grp_pomar', icon: '🌱', titulo: 'Pomar', desc: 'Inventário de mudas e talhões, manejo agronômico e linha do tempo.', target: 'pomar', img: 'assets/serra-vale.jpg' },
  { id: 'grp_agua', icon: '💧', titulo: 'Água', desc: 'Captação pluvial, cisterna, adutora CAERN e abastecimento por carro-pipa.', target: 'agua', img: 'assets/serra-panorama.jpg' },
  { id: 'grp_equipe', icon: '👷', titulo: 'Equipe', desc: 'Trabalhadores fixos e diaristas, chaves PIX e histórico de pagamentos.', target: 'equipe', img: 'assets/serra-vale.jpg' },
  { id: 'grp_imoveis', icon: '🏠', titulo: 'Imóveis', desc: 'Manutenção patrimonial e contas fixas do Mirante Amay, Mossoró e Usina.', target: 'imoveis', img: 'assets/serra-panorama.jpg' },
  { id: 'grp_veiculos', icon: '🚙', titulo: 'Frota', desc: 'Importação Drivvo, eficiência (km/kWh e km/L), custo por km e revisões.', target: 'veiculos', img: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80' },
  { id: 'grp_saude', icon: '🩺', titulo: 'Saúde', desc: 'Prontuário clínico vitalício, exames, prescrições, biometria e vacinas.', target: 'saude', img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80' },
  { id: 'grp_financas', icon: '💰', titulo: 'Financeiro', desc: 'Fluxo de caixa consolidado e acerto de rateios por participante.', target: 'financas', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80' },
  { id: 'grp_cadastros', icon: '⚙️', titulo: 'Cadastros', desc: 'Produtos, serviços, usuários/poderes, auditoria, fornecedores e marca.', target: 'cadastros', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80' }
];

const DEFAULT_RATEIO_REGRAS = [
  { id: 'rat_mavi_100', nome: 'Exclusivo Mavi (100%)', cotas: { Mavi: 100 } },
  { id: 'rat_mirante_4', nome: 'Rateio Mirante (Mavi 30% • Manel 25% • Jedson 25% • Judson 20%)', cotas: { Mavi: 30, Manel: 25, Jedson: 25, Judson: 20 } },
  { id: 'rat_igual_4', nome: 'Rateio Igualitário 4 Partes (25% cada)', cotas: { Mavi: 25, Manel: 25, Jedson: 25, Judson: 25 } }
];

function getCurrentPageFile() {
  const seg = (window.location.pathname.split('/').pop() || 'index.html').trim();
  if (!seg) return 'index.html';
  return seg.includes('.') ? seg : `${seg}.html`;
}

function setAuthCookie(payloadObj, days = 180) {
  try {
    const val = encodeURIComponent(JSON.stringify(payloadObj));
    const maxAge = days * 24 * 60 * 60;
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${COOKIE_SESSION_NAME}=${val}; path=/; max-age=${maxAge}; SameSite=Lax${secureFlag}`;
    localStorage.setItem(SESSION_KEY, JSON.stringify(payloadObj));
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payloadObj));
  } catch {}
}

function getAuthCookie() {
  try { const ls = localStorage.getItem(SESSION_KEY); if (ls) return JSON.parse(ls); } catch {}
  try {
    const cookies = document.cookie ? document.cookie.split('; ') : [];
    for (const c of cookies) {
      if (c.startsWith(COOKIE_SESSION_NAME + '=')) return JSON.parse(decodeURIComponent(c.substring(COOKIE_SESSION_NAME.length + 1)));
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
  return String(valor || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function hashCadastro(valor) {
  let h = 2166136261;
  for (const ch of normalizarChaveCadastro(valor)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function novoIdCadastro(prefixo) {
  return `${prefixo}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function vincularEntidadeCadastro(db, papel, registro) {
  db.contatosCadastro = db.contatosCadastro || [];
  const campoId = papel === 'trabalhador' ? 'trabalhadorId' : 'fornecedorId';
  const chave = normalizarChaveCadastro(registro.nome);
  let entidade = db.contatosCadastro.find(c => String(c[campoId] || '') === String(registro.id));
  if (!entidade && registro.contatoId) entidade = db.contatosCadastro.find(c => String(c.id) === String(registro.contatoId));
  if (!entidade && chave) {
    const candidatas = db.contatosCadastro.filter(c => normalizarChaveCadastro(c.nome) === chave && !c[campoId]);
    if (candidatas.length === 1) {
      entidade = candidatas[0];
      entidade.revisarVinculo = true;
    }
  }
  if (!entidade) {
    const mesmoNome = db.contatosCadastro.some(c => normalizarChaveCadastro(c.nome) === chave);
    entidade = {
      id: `contato_${papel}_${hashCadastro(chave)}_${String(registro.id)}`,
      nome: registro.nome,
      papeis: [],
      revisarVinculo: !!mesmoNome,
      origem: 'cadastro'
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
  const nome = String(dados.nome || '').trim();
  const chave = normalizarChaveCadastro(nome);
  if (!chave) return null;
  const encontrados = db.trabalhadores.filter(t => normalizarChaveCadastro(t.nome) === chave);
  if (encontrados.length > 1) return null;
  if (encontrados.length === 1) return encontrados[0];
  const trabalhador = {
    id: dados.id || novoIdCadastro('trab'), nome,
    vinculo: dados.vinculo || 'A confirmar',
    funcao: dados.funcao || '', base: Number(dados.base) || 0, pix: dados.pix || '',
    statusCadastro: dados.statusCadastro || 'REVISAR', ativo: true,
    criadoEm: new Date().toISOString()
  };
  db.trabalhadores.unshift(trabalhador);
  vincularEntidadeCadastro(db, 'trabalhador', trabalhador);
  db.equipeRdoCatalogo = Array.from(new Set([...(db.equipeRdoCatalogo || []), nome]));
  return trabalhador;
}

function renomearTrabalhadorCadastro(db, id, novoNome) {
  const trabalhador = (db.trabalhadores || []).find(t => String(t.id) === String(id));
  const nome = String(novoNome || '').trim();
  if (!trabalhador || !nome) return false;
  const chave = normalizarChaveCadastro(nome);
  if ((db.trabalhadores || []).some(t => String(t.id) !== String(id) && normalizarChaveCadastro(t.nome) === chave)) {
    alert('Já existe um trabalhador com esse nome. Confira o cadastro antes de alterar.');
    return false;
  }
  const antigo = trabalhador.nome;
  trabalhador.nome = nome;
  (db.pagamentosTrab || []).forEach(p => {
    if (String(p.trabalhadorId || '') === String(id)) p.trabalhador = nome;
  });
  (db.contatosCadastro || []).forEach(c => {
    if (String(c.trabalhadorId || '') === String(id)) c.nome = nome;
  });
  db.equipeRdoCatalogo = Array.from(new Set((db.trabalhadores || []).map(t => t.nome).filter(Boolean)));
  return true;
}

function arquivarTrabalhadorCadastro(db, id) {
  const trabalhador = (db.trabalhadores || []).find(t => String(t.id) === String(id));
  if (!trabalhador) return false;
  trabalhador.ativo = false;
  trabalhador.statusCadastro = 'INATIVO';
  return true;
}

function garantirFornecedorCadastro(db, dados = {}) {
  db.fornecedores = db.fornecedores || [];
  const nome = String(dados.nome || '').trim();
  const chave = normalizarChaveCadastro(nome);
  if (!chave) return null;
  const encontrados = db.fornecedores.filter(f => normalizarChaveCadastro(f.nome) === chave);
  if (encontrados.length > 1) return null;
  if (encontrados.length === 1) return encontrados[0];
  const fornecedor = {
    id: dados.id || novoIdCadastro('forn'), nome,
    grupo: dados.grupo || 'Construção Civil', esp: dados.esp || '', tel: String(dados.tel || '').replace(/\D/g, ''),
    conversas: [], ativo: true, statusCadastro: 'ATIVO', criadoEm: new Date().toISOString()
  };
  db.fornecedores.unshift(fornecedor);
  vincularEntidadeCadastro(db, 'fornecedor', fornecedor);
  return fornecedor;
}

function renomearFornecedorCadastro(db, id, novoNome) {
  const fornecedor = (db.fornecedores || []).find(f => String(f.id) === String(id));
  const nome = String(novoNome || '').trim();
  if (!fornecedor || !nome) return false;
  const chave = normalizarChaveCadastro(nome);
  if ((db.fornecedores || []).some(f => String(f.id) !== String(id) && normalizarChaveCadastro(f.nome) === chave)) {
    alert('Já existe um fornecedor com esse nome. Confira o cadastro antes de alterar.');
    return false;
  }
  const antigo = fornecedor.nome;
  fornecedor.nome = nome;
  (db.compras || []).forEach(c => {
    if (String(c.fornecedorId || '') === String(id)) c.forn = nome;
  });
  (db.orcamentosPropostas || []).forEach(p => {
    if (String(p.fornecedorId || '') === String(id)) p.empresa = nome;
  });
  (db.contatosCadastro || []).forEach(c => {
    if (String(c.fornecedorId || '') === String(id)) c.nome = nome;
  });
  return true;
}

function arquivarFornecedorCadastro(db, id) {
  const fornecedor = (db.fornecedores || []).find(f => String(f.id) === String(id));
  if (!fornecedor) return false;
  fornecedor.ativo = false;
  fornecedor.statusCadastro = 'INATIVO';
  return true;
}

function upsertContato360(db, payload = {}) {
  db.fornecedores = db.fornecedores || [];
  db.trabalhadores = db.trabalhadores || [];
  db.contatosCadastro = db.contatosCadastro || [];

  const nome = String(payload.nome || '').trim();
  const chave = normalizarChaveCadastro(nome);
  if (!chave || chave === 'adutora') return null;

  let forn = payload.id !== undefined && payload.id !== ''
    ? db.fornecedores.find(f => String(f.id) === String(payload.id))
    : null;
  let trab = payload.id !== undefined && payload.id !== ''
    ? db.trabalhadores.find(t => String(t.id) === String(payload.id))
    : null;

  if (!forn) forn = db.fornecedores.find(f => normalizarChaveCadastro(f.nome) === chave) || null;
  if (!trab) trab = db.trabalhadores.find(t => normalizarChaveCadastro(t.nome) === chave) || null;

  const nomeAntigo = forn?.nome || trab?.nome || nome;
  const idUnico = forn?.id ?? trab?.id ?? (payload.id || novoIdCadastro('cad'));
  const contatoId = `contato_${idUnico}`;

  const ehFornecedor = payload.ehFornecedor !== undefined ? !!payload.ehFornecedor : true;
  const ehTrabalhador = payload.ehTrabalhador !== undefined ? !!payload.ehTrabalhador : !!trab;
  const papeis = [];
  if (ehFornecedor || ehTrabalhador) papeis.push('fornecedor');
  if (ehTrabalhador) papeis.push('trabalhador');

  const tel = String(payload.tel ?? forn?.tel ?? trab?.tel ?? '').replace(/\D/g, '');
  const pix = String(payload.pix ?? forn?.pix ?? trab?.pix ?? '').trim();
  const pixTitular = String(payload.pixTitular ?? forn?.pixTitular ?? trab?.pixTitular ?? '').trim();
  const doc = String(payload.doc ?? forn?.doc ?? trab?.doc ?? '').trim();
  const vendedor = String(payload.vendedor ?? forn?.vendedor ?? '').trim();
  const entregaSerra = String(payload.entregaSerra ?? forn?.entregaSerra ?? '').trim();
  const politicaDesconto = String(payload.politicaDesconto ?? forn?.politicaDesconto ?? '').trim();
  const endereco = String(payload.endereco ?? forn?.endereco ?? trab?.endereco ?? '').trim();
  const mapsUrl = String(payload.mapsUrl ?? forn?.mapsUrl ?? '').trim();
  const grupo = String(payload.grupo ?? forn?.grupo ?? 'Construção Civil').trim() || 'Construção Civil';
  const esp = String(payload.esp ?? payload.funcao ?? forn?.esp ?? trab?.funcao ?? '').trim();
  const vinculo = String(payload.vinculo ?? trab?.vinculo ?? (ehTrabalhador ? 'Diária / Empreita' : 'Fornecedor Comercial')).trim();
  const base = payload.base !== undefined ? (Number(payload.base) || 0) : (Number(trab?.base ?? forn?.base) || 0);
  const obs = String(payload.obs ?? forn?.obs ?? trab?.obs ?? '').trim();
  const ativo = payload.ativo !== undefined ? !!payload.ativo : (forn ? forn.ativo !== false : (trab ? trab.ativo !== false : true));
  const conversas = Array.isArray(payload.conversas)
    ? payload.conversas
    : (Array.isArray(forn?.conversas) ? forn.conversas : []);

  const dadosComuns = {
    id: idUnico, nome, grupo, esp, funcao: esp, vinculo, base,
    tel, pix, pixTitular, doc, vendedor, entregaSerra, politicaDesconto,
    endereco, mapsUrl, obs, conversas, ativo,
    statusCadastro: ativo ? 'ATIVO' : 'INATIVO',
    papeis, contatoId,
    tipoContato: ehTrabalhador ? 'EQUIPE_PRESTADOR' : 'EMPRESA_FORNECEDOR'
  };

  if (forn) {
    Object.assign(forn, dadosComuns);
  } else {
    forn = { ...dadosComuns, criadoEm: new Date().toISOString() };
    db.fornecedores.unshift(forn);
  }

  if (ehTrabalhador) {
    if (trab) {
      Object.assign(trab, dadosComuns);
    } else {
      trab = { ...dadosComuns, criadoEm: new Date().toISOString() };
      db.trabalhadores.unshift(trab);
    }
  } else if (trab && payload.removerDeEquipe === true) {
    db.trabalhadores = db.trabalhadores.filter(t => String(t.id) !== String(trab.id));
    trab = null;
  }

  // Propaga renomeação em cascata se o nome mudou
  if (normalizarChaveCadastro(nomeAntigo) !== chave) {
    const kAnt = normalizarChaveCadastro(nomeAntigo);
    (db.compras || []).forEach(c => {
      if (String(c.fornecedorId || '') === String(idUnico) || normalizarChaveCadastro(c.forn) === kAnt) {
        c.forn = nome; c.fornecedorId = idUnico;
      }
    });
    (db.orcamentosPropostas || []).forEach(p => {
      if (String(p.fornecedorId || '') === String(idUnico) || normalizarChaveCadastro(p.empresa) === kAnt) {
        p.empresa = nome; p.fornecedorId = idUnico;
      }
    });
    (db.pagamentosTrab || []).forEach(p => {
      if (String(p.trabalhadorId || '') === String(idUnico) || normalizarChaveCadastro(p.trabalhador || p.nome) === kAnt) {
        p.trabalhador = nome; p.trabalhadorId = idUnico;
      }
    });
  }

  let ent = db.contatosCadastro.find(c =>
    String(c.id) === contatoId ||
    String(c.fornecedorId || '') === String(idUnico) ||
    String(c.trabalhadorId || '') === String(idUnico)
  );
  const entPayload = {
    id: contatoId, nome, grupo, esp, vinculo, base, tel, pix, pixTitular, doc,
    vendedor, entregaSerra, politicaDesconto, endereco, mapsUrl, obs,
    papeis, ativo, revisarVinculo: false, origem: 'cadastro_unificado',
    fornecedorId: forn.id, trabalhadorId: trab ? trab.id : null
  };
  if (ent) Object.assign(ent, entPayload);
  else db.contatosCadastro.unshift(entPayload);

  db.equipeRdoCatalogo = Array.from(new Set((db.trabalhadores || []).filter(t => t.ativo !== false).map(t => t.nome).filter(Boolean)));
  return { forn, trab, contato: ent || entPayload };
}

function getContatoFinanceiro360(db, idOuNome) {
  const chaveBusca = normalizarChaveCadastro(idOuNome);
  const forn = (db.fornecedores || []).find(f => String(f.id) === String(idOuNome) || normalizarChaveCadastro(f.nome) === chaveBusca);
  const trab = (db.trabalhadores || []).find(t => String(t.id) === String(idOuNome) || normalizarChaveCadastro(t.nome) === chaveBusca);
  const idAlvo = String(forn?.id ?? trab?.id ?? idOuNome);
  const chaveNome = normalizarChaveCadastro(forn?.nome || trab?.nome || idOuNome);

  const matchNomeOuId = (regId, regNome) =>
    (regId !== undefined && regId !== '' && String(regId) === idAlvo) ||
    (chaveNome && normalizarChaveCadastro(regNome) === chaveNome);

  let pagoObras = 0, aPagarObras = 0, descontoObtido = 0;
  const comprasVinc = [];
  (db.compras || []).forEach(c => {
    if (!matchNomeOuId(c.fornecedorId, c.forn)) return;
    const total = Number(c.valor) || 0;
    let pago = 0;
    if (typeof c.valorPago === 'number' && !isNaN(c.valorPago)) pago = Math.min(total, Math.max(0, c.valorPago));
    else if (Array.isArray(c.pagamentos) && c.pagamentos.length) pago = Math.min(total, c.pagamentos.reduce((s, p) => s + (Number(p.valor) || 0), 0));
    else pago = (String(c.status || '').toLowerCase() === 'a pagar' || c.pago === false) ? 0 : total;
    const saldo = Math.max(0, +(total - pago).toFixed(2));
    pagoObras += pago;
    aPagarObras += saldo;
    descontoObtido += Number(c.desconto) || 0;
    comprasVinc.push({ ...c, _pagoCalc: pago, _saldoCalc: saldo });
  });

  // Pagamentos de Equipe NÃO vinculados a compras (evita somar 2x Odair, Odacir, Ademir, Enildo etc.)
  let pagoEquipeExtra = 0, aPagarEquipeExtra = 0;
  const pgtosEquipe = [];
  (db.pagamentosTrab || []).forEach(p => {
    if (!matchNomeOuId(p.trabalhadorId, p.trabalhador || p.nome)) return;
    pgtosEquipe.push(p);
    if (p.compraVinculadaId && comprasVinc.some(c => String(c.id) === String(p.compraVinculadaId))) return;
    const val = Number(p.valor) || 0;
    const st = String(p.pgto || p.status || '').toLowerCase();
    if (st === 'pago') pagoEquipeExtra += val;
    else aPagarEquipeExtra += val;
  });

  // Outros módulos (Água, Pomar, Frota)
  let pagoOutros = 0;
  (db.agua || []).forEach(a => {
    if (matchNomeOuId(a.fornecedorId, a.origem) || (chaveNome && normalizarChaveCadastro(a.obs).includes(chaveNome))) {
      pagoOutros += Number(a.valor) || 0;
    }
  });
  (db.abastecimentos || []).forEach(a => {
    if (chaveNome && normalizarChaveCadastro(a.local) === chaveNome) pagoOutros += Number(a.total) || 0;
  });
  (db.pomarCompras || []).forEach(pc => {
    const jaEmCompras = (db.compras || []).some(c => Array.isArray(c.pomarCompraVinculadaIds) && c.pomarCompraVinculadaIds.includes(pc.id));
    if (!jaEmCompras && chaveNome && normalizarChaveCadastro(pc.fornecedor) === chaveNome) {
      pagoOutros += Number(pc.valor) || 0;
    }
  });

  const orcamentos = (db.orcamentosPropostas || []).filter(o => matchNomeOuId(o.fornecedorId, o.empresa));
  const rdosPresente = (db.rdo || []).filter(r =>
    (Array.isArray(r.equipeIds) && r.equipeIds.some(eid => String(eid) === idAlvo)) ||
    String(r.equipe || '').split(/[,;/]+/).some(n => normalizarChaveCadastro(n) === chaveNome)
  );

  return {
    pagoTotal: +(pagoObras + pagoEquipeExtra + pagoOutros).toFixed(2),
    aPagarTotal: +(aPagarObras + aPagarEquipeExtra).toFixed(2),
    pagoObras: +pagoObras.toFixed(2),
    pagoEquipeExtra: +pagoEquipeExtra.toFixed(2),
    pagoOutros: +pagoOutros.toFixed(2),
    descontoObtido: +descontoObtido.toFixed(2),
    compras: comprasVinc.sort((a, b) => String(b.data || '').localeCompare(String(a.data || ''))),
    pgtosEquipe: pgtosEquipe.sort((a, b) => String(b.data || '').localeCompare(String(a.data || ''))),
    orcamentos,
    rdosCount: rdosPresente.length
  };
}

function normalizarCadastrosObra(db) {
  db.trabalhadores = (db.trabalhadores || []).map(t => ({ ...t, ativo: t.ativo !== false && t.statusCadastro !== 'INATIVO', statusCadastro: t.statusCadastro || 'ATIVO' }));
  db.fornecedores = (db.fornecedores || []).map(f => ({ ...f, ativo: f.ativo !== false && f.statusCadastro !== 'INATIVO', statusCadastro: f.statusCadastro || 'ATIVO', conversas: f.conversas || [] }));
  db.contatosCadastro = db.contatosCadastro || [];
  db.equipeRdoCatalogo = db.equipeRdoCatalogo || [];

  // Ignora nomes de usuários/sócios/arquiteto para nunca recriar fantasmas legado_* ao salvar RDO
  const nomesIgnorarEquipe = new Set([
    'mavi', 'sidney', 'karol', 'adutora',
    ...(db.rateioSocios || []).map(s => normalizarChaveCadastro(s)),
    ...(db.usuarios || []).map(u => normalizarChaveCadastro(u.login)),
    ...(db.usuarios || []).map(u => normalizarChaveCadastro(String(u.nome || '').split('(')[0]))
  ]);

  db.equipeRdoCatalogo = Array.from(new Set(
    db.trabalhadores.filter(t => t.ativo !== false && !nomesIgnorarEquipe.has(normalizarChaveCadastro(t.nome)))
      .map(t => String(t.nome || '').trim()).filter(Boolean)
  ));

  // Garante que todo trabalhador também exista espelhado em fornecedores (prestador unificado)
  db.trabalhadores.forEach(t => {
    vincularEntidadeCadastro(db, 'trabalhador', t);
    const k = normalizarChaveCadastro(t.nome);
    let f = db.fornecedores.find(x => String(x.id) === String(t.id) || normalizarChaveCadastro(x.nome) === k);
    if (!f && k) {
      f = {
        id: t.id, nome: t.nome, grupo: 'Construção Civil', esp: t.funcao || 'Mão de Obra / Serviços',
        tel: t.tel || '', pix: t.pix || '', endereco: t.endereco || '', mapsUrl: '',
        conversas: [], ativo: t.ativo !== false, statusCadastro: t.statusCadastro || 'ATIVO',
        tipoContato: 'EQUIPE_PRESTADOR', contatoId: t.contatoId
      };
      db.fornecedores.push(f);
    } else if (f) {
      if (!f.pix && t.pix) f.pix = t.pix;
      if (!f.tel && t.tel) f.tel = t.tel;
      if (!f.endereco && t.endereco) f.endereco = t.endereco;
    }
  });
  db.fornecedores.forEach(f => vincularEntidadeCadastro(db, 'fornecedor', f));

  db.pagamentosTrab = (db.pagamentosTrab || []).map(p => {
    const trabalhadorNome = String(p.trabalhador || p.nome || p.profissional || '').trim();
    const matches = db.trabalhadores.filter(t => normalizarChaveCadastro(t.nome) === normalizarChaveCadastro(trabalhadorNome));
    const trabalhador = matches.length === 1 ? matches[0] : null;
    const valor = p.valor !== undefined && p.valor !== null ? Number(p.valor) || 0 : (Number(p.dias) || 0) * (Number(p.valorUnit) || 0);
    const situacaoOriginal = String(p.status || p.pgto || '').trim();
    const chaveSituacao = normalizarChaveCadastro(situacaoOriginal);
    const status = chaveSituacao === 'a pagar' ? 'A Pagar' : ['pago', 'paga'].includes(chaveSituacao) ? 'Pago' : 'A confirmar';
    const formasConhecidas = new Set(['pix', 'dinheiro', 'transferencia', 'ted', 'doc', 'cartao', 'cheque', 'deposito']);
    const formaLegada = String(p.pgto || '').trim();
    const formaPagamento = p.formaPagamento || p.meioPagamento ||
      (formasConhecidas.has(normalizarChaveCadastro(formaLegada)) ? formaLegada :
      (formasConhecidas.has(chaveSituacao) ? situacaoOriginal : ''));
    const statusLegadoOriginal = p.statusLegadoOriginal ||
      (situacaoOriginal && !['a pagar', 'pago', 'paga', 'a confirmar'].includes(chaveSituacao) ? situacaoOriginal : '');
    return { ...p, trabalhador: trabalhadorNome, trabalhadorId: p.trabalhadorId || trabalhador?.id || '', servico: p.servico || p.etapa || 'Mão de obra', valor, ...(formaPagamento ? { formaPagamento } : {}), ...(statusLegadoOriginal ? { statusLegadoOriginal } : {}), status, pgto: status };
  });

  db.compras = (db.compras || []).map(c => {
    if (c.fornecedorId) return c;
    const matches = db.fornecedores.filter(f => normalizarChaveCadastro(f.nome) === normalizarChaveCadastro(c.forn || ''));
    return matches.length === 1 ? { ...c, fornecedorId: matches[0].id } : c;
  });
  db.orcamentosPropostas = (db.orcamentosPropostas || []).map(p => {
    if (p.fornecedorId) return p;
    const matches = db.fornecedores.filter(f => normalizarChaveCadastro(f.nome) === normalizarChaveCadastro(p.empresa || ''));
    return matches.length === 1 ? { ...p, fornecedorId: matches[0].id } : p;
  });
  db.rdo = (db.rdo || []).map(r => {
    const nomes = String(r.equipe || '').split(/[,;/]+/).map(n => n.trim()).filter(Boolean);
    const ids = nomes.map(n => db.trabalhadores.find(t => normalizarChaveCadastro(t.nome) === normalizarChaveCadastro(n))?.id).filter(Boolean);
    return { ...r, equipeIds: Array.from(new Set([...(r.equipeIds || []), ...ids])) };
  });
  return db;
}

function normalizeDBStructure(db) {
  db.siteLogo = db.siteLogo || 'logo.png';
  db.siteIcon = db.siteIcon || 'icon-192.png';
  db.siteTitle = db.siteTitle || 'MIRANTE AMAY';
  db.siteSubtitle = db.siteSubtitle || 'Refúgio • Serra João do Vale • RN';
  db.galleryCarousel = (db.galleryCarousel && db.galleryCarousel.length) ? db.galleryCarousel : JSON.parse(JSON.stringify(DEFAULT_CAROUSEL));

  if (!db.portalGroups || db.portalGroups.length < 9) {
    db.portalGroups = JSON.parse(JSON.stringify(DEFAULT_PORTAL_GROUPS));
  } else if (!db.portalGroups.some(g => g.target === 'ideias')) {
    db.portalGroups.splice(1, 0, DEFAULT_PORTAL_GROUPS[1]);
  }

  db.usuarios = (db.usuarios && db.usuarios.length) ? db.usuarios : [
    { id: 1, nome: 'Mavi (Administrador)', login: 'mavi', senha: '8892', role: 'admin' },
    { id: 2, nome: 'Família / Visualização', login: 'familia', senha: '1234', role: 'viewer' }
  ];
  const adminUsr = db.usuarios.find(u => u.id === 1 && u.login === 'admin' && u.senha === 'amay2026');
  if (adminUsr) { adminUsr.login = 'mavi'; adminUsr.senha = '8892'; }

  if (!db.usuarios.some(u => (u.login || '').toLowerCase() === 'sidney')) {
    db.usuarios.push({
      id: 3, nome: 'Sidney (Arquiteto)', login: 'sidney', senha: '1234', role: 'custom',
      allowedPages: ['obras.html', 'ideias.html'],
      poderes: { criar: true, editar: true, excluir: false, financeiro: false }
    });
  }

  const todasPaginas = PORTAL_MODULES.map(m => m.file);
  db.usuarios = db.usuarios.map(u => {
    if (u.role === 'admin') return { ...u, allowedPages: todasPaginas, poderes: { criar: true, editar: true, excluir: true, financeiro: true } };
    if (u.role === 'viewer') return { ...u, allowedPages: u.allowedPages || todasPaginas.filter(f => f !== 'cadastros.html'), poderes: u.poderes || { criar: false, editar: false, excluir: false, financeiro: true } };
    return {
      ...u,
      allowedPages: Array.isArray(u.allowedPages) && u.allowedPages.length ? u.allowedPages : ['obras.html'],
      poderes: Object.assign({ criar: true, editar: true, excluir: false, financeiro: false }, u.poderes || {})
    };
  });

  db.rateioSocios = db.rateioSocios || ['Mavi', 'Jedson', 'Judson', 'Manel', 'Gleydson'];
  db.rateioRegras = (db.rateioRegras && db.rateioRegras.length) ? db.rateioRegras : JSON.parse(JSON.stringify(DEFAULT_RATEIO_REGRAS));
  db.etapas = (db.etapas || []).map(e => ({
    ...e,
    nome: e.nome, orcamento: Number(e.orcamento) || 0, pct: Number(e.pct) || 0,
    rateioId: e.rateioId || 'rat_mavi_100', checklist: e.checklist || []
  }));
  db.galeriaEtapas = db.galeriaEtapas || [];
  db.cronologiaPosts = db.cronologiaPosts || [];
  db.gpsPoints = db.gpsPoints || [];
  db.pendenciasObra = db.pendenciasObra || [];
  db.listaComprasObra = db.listaComprasObra || [];
  db.sobrasObra = db.sobrasObra || [];
  db.ideias = db.ideias || [];
  db.orcamentosItens = db.orcamentosItens || [];
  db.orcamentosPropostas = db.orcamentosPropostas || [];
  db.auditLog = db.auditLog || [];
  db.projetoArquitetonico = Object.assign({
    nome: 'Sidney', dados: 'Arquiteto responsável pelo projeto residencial • Mirante Amay',
    escopo: 'Projeto arquitetônico da residência no platô (tijolos ecológicos e telhas sanduíche).',
    valorTotal: 0, valorPago: 0, statusPgto: 'A combinar', imagem: 'icon-512.png', pdfs: [], galeria: []
  }, db.projetoArquitetonico || {});

  db.fornecedores = (db.fornecedores || []).map(f => ({ ...f, conversas: f.conversas || [] }));
  db.fornGrupos = db.fornGrupos || ['Construção Civil', 'Pomar & Agrofloresta', 'Recursos Hídricos / Pipa', 'Frota & Oficina', 'Energia Solar & Elétrica', 'Outros Serviços'];
  db.prodCategorias = db.prodCategorias || ['Construção Básica', 'Hidráulica', 'Elétrica', 'Tintas & Acabamentos', 'Madeira & Cobertura', 'Ferramentas & EPI', 'Elétrica / EV', 'Conectividade', 'Segurança', 'Pomar'];
  // Preserva ...p integralmente (aliases, saldoEstoque, menorPrecoCompra, codigoRef, obs, etc.)
  db.produtos = (db.produtos || []).map(p => ({
    ...p,
    id: p.id || Date.now() + Math.random(), nome: p.nome, marca: p.marca || '',
    categoria: p.categoria || 'Construção Básica', un: p.un || 'Unidade',
    qtdPadrao: Number(p.qtdPadrao) || 1, preco: Number(p.preco) || 0,
    foto: p.foto || '', origem: p.origem || 'Catálogo', historico: p.historico || []
  }));
  db.servUnidades = db.servUnidades || ['Hora', 'Diária', 'Metro Linear', 'Metro Quadrado (m²)', 'Empreita / Fechado', 'Mensal'];
  db.servicosCatalogo = (db.servicosCatalogo || []).map(s => ({
    ...s,
    id: s.id || Date.now() + Math.random(), nome: s.nome, unidade: s.unidade || 'Diária',
    prestador: s.prestador || '', valorRef: Number(s.valorRef) || 0, historico: s.historico || []
  }));

  db.carros = db.carros || [];
  db.veicTipos = db.veicTipos || ['100% Elétrico (kWh)', 'Diesel (Litros)', 'Gasolina / Etanol (Litros)', 'Híbrido (Litros + kWh)'];
  db.veicCategorias = db.veicCategorias || ['⚡ Recarga Elétrica / Wallbox', '⛽ Abastecimento Diesel / Combustível', '🔧 Revisão & Manutenção Mecânica', '🛡️ Seguro Veicular', '📄 IPVA / Licenciamento / Taxas', '🛞 Pneus, Alinhamento & Suspensão', '🏕️ Acessórios Overland / Equipamentos', '🧼 Lavagem, Estética & Estacionamento', '🚨 Multas / Pedágios / Outros'];
  db.familia = db.familia || [];
  db.famPapeis = db.famPapeis || ['Titular', 'Cônjuge', 'Filho(a)', 'Familiar'];
  db.sanguesLista = db.sanguesLista || ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  db.aguaOrigens = db.aguaOrigens || ['Carro-Pipa Avulso', 'Associação Comunitária Chã do Cajueiro', 'Captação Chuva (Cisterna 54.000L)'];
  db.imoveisLista = db.imoveisLista || [];
  db.pomarSetores = db.pomarSetores || [];
  db.pomarStatusLista = db.pomarStatusLista || ['🌱 Recém-plantada / Adaptação', '🌿 Desenvolvimento Vegetativo', '🌸 Floração', '🥭 Frutificação / Colheita', '🩺 Em Tratamento / Poda'];
  db.pomarManejoTipos = db.pomarManejoTipos || ['Adubação Orgânica / Química', 'Poda de Formação / Limpeza', 'Irrigação / Gotejamento', 'Controle Fitossanitário', 'Coroamento & Cobertura Morta', 'Colheita / Avaliação'];
  db.trabVinculos = db.trabVinculos || ['Fixo Mensal', 'Diária / Empreita', 'Empreita / Serviço', 'Consultoria Técnica'];
  db.casaTipos = db.casaTipos || ['Manutenção Preventiva', 'Reparo Corretivo', 'Energia / Conta Fixa', 'Internet / Starlink', 'Imposto / Taxa Patrimonial', 'Equipamento / Ferramenta'];
  db.saudeTipos = db.saudeTipos || ['Consulta Médica', 'Exame Laboratorial', 'Exame de Imagem', 'Prescrição / Receita', 'Biometria / Medidas', 'Internação / Procedimento'];
  db.vacinasLista = db.vacinasLista || ['BCG', 'Hepatite B', 'Penta / DTP', 'VIP / VOP (Poliomielite)', 'Rotavírus', 'Pneumocócica 10/13', 'Meningocócica C / ACWY', 'Febre Amarela', 'Tríplice Viral (SCR)', 'Varicela', 'Hepatite A', 'HPV', 'Influenza (Gripe)', 'COVID-19', 'dTpa (Tétano/Difteria)'];
  db.finCategorias = db.finCategorias || ['Moradia & Contas Fixas', 'Alimentação & Supermercado', 'Educação & Filhos', 'Saúde & Bem-estar', 'Lazer & Expedições', 'Investimentos / Reserva', 'Salário & Rendimentos'];
  db.trabalhadores = db.trabalhadores || [];
  db.equipeRdoCatalogo = db.equipeRdoCatalogo || [];
  db.equipRdoCatalogo = db.equipRdoCatalogo || [];
  db.contatosCadastro = db.contatosCadastro || [];
  db.rdo = db.rdo || [];
  db.compras = db.compras || [];
  db.plantas = db.plantas || [];
  db.agua = db.agua || [];
  db.pagamentosTrab = db.pagamentosTrab || [];
  db.casa = db.casa || [];
  db.abastecimentos = db.abastecimentos || [];
  db.saudeRegistros = db.saudeRegistros || [];
  db.vacinas = db.vacinas || {};
  db.financas = db.financas || [];
  normalizarCadastrosObra(db);
  return db;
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

const TABELAS_RASTREADAS = [
  'compras', 'rdo', 'etapas', 'galeriaEtapas', 'cronologiaPosts', 'fornecedores', 'contatosCadastro',
  'plantas', 'agua', 'trabalhadores', 'pagamentosTrab', 'casa',
  'carros', 'abastecimentos', 'saudeRegistros', 'ideias',
  'produtos', 'orcamentosItens', 'orcamentosPropostas', 'usuarios', 'pendenciasObra', 'listaComprasObra', 'sobrasObra'
];

function getCarimboUsuarioAtual() {
  if (currentUser) return `${currentUser.nome} (${currentUser.login})`;
  const auth = getAuthCookie();
  return auth && auth.login ? `${auth.login}` : 'Sistema';
}

function getCarimboDataHora() {
  const d = new Date();
  return { texto: `${d.toLocaleDateString('pt-BR')} ${d.toLocaleTimeString('pt-BR')}`, iso: d.toISOString() };
}

function identificarRegistroAuditoria(item) {
  if (!item || typeof item !== 'object') return 'Registro';
  return item.titulo || item.nome || item.item || item.descricao || item.etapa || item.frente || item.empresa || item.placa || `ID ${item.id || ''}`;
}

function compararCamposAuditoria(antigo, novo) {
  const mudancas = [];
  const ignorar = new Set(['criadoPor', 'criadoEm', 'criadoEmIso', 'atualizadoPor', 'atualizadoEm', 'fotos', 'notaFotos', 'notaFoto', 'imagem', 'src', 'img', 'foto', 'fotoCapa', 'historico', 'conversas', 'pdfs', 'galeria']);
  const chaves = new Set([...Object.keys(antigo || {}), ...Object.keys(novo || {})]);
  chaves.forEach(k => {
    if (ignorar.has(k)) return;
    const vAnt = antigo[k], vNov = novo[k];
    if (typeof vAnt === 'object' || typeof vNov === 'object') return;
    if (String(vAnt ?? '') !== String(vNov ?? '')) mudancas.push(`${k}: "${vAnt ?? 'vazio'}" → "${vNov ?? 'vazio'}"`);
  });
  if (mudancas.length) return mudancas.join(' | ');
  if (JSON.stringify(antigo) !== JSON.stringify(novo)) return 'Anexo, PDF, foto, checklist ou sub-item modificado';
  return '';
}

function registrarAuditoriaGlobal(dbNovo) {
  if (!dbNovo || typeof dbNovo !== 'object') return dbNovo;
  const usuario = getCarimboUsuarioAtual();
  const agora = getCarimboDataHora();

  const dbAnt = memoryDBCache || {};
  if (!Array.isArray(dbNovo.auditLog)) dbNovo.auditLog = [];

  TABELAS_RASTREADAS.forEach(tabela => {
    const listaNova = dbNovo[tabela];
    if (!Array.isArray(listaNova)) return;
    const listaAnt = Array.isArray(dbAnt[tabela]) ? dbAnt[tabela] : [];
    const mapaAnt = new Map();
    listaAnt.forEach((it, i) => mapaAnt.set(it && it.id !== undefined ? String(it.id) : `idx_${i}`, it));
    const chavesAtuais = new Set();

    listaNova.forEach((item, i) => {
      if (!item || typeof item !== 'object') return;
      if (!item.criadoPor) item.criadoPor = usuario;
      if (!item.criadoEm) item.criadoEm = agora.texto;

      const k = item.id !== undefined ? String(item.id) : `idx_${i}`;
      chavesAtuais.add(k);
      const itemAnt = mapaAnt.get(k);

      if (!itemAnt) {
        dbNovo.auditLog.unshift({
          id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          dataHora: agora.texto, iso: agora.iso, usuario, acao: 'CRIOU',
          modulo: tabela, item: identificarRegistroAuditoria(item), detalhe: `Novo registro incluído (${usuario})`
        });
      } else {
        const diff = compararCamposAuditoria(itemAnt, item);
        if (diff) {
          dbNovo.auditLog.unshift({
            id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            dataHora: agora.texto, iso: agora.iso, usuario, acao: 'ALTEROU',
            modulo: tabela, item: identificarRegistroAuditoria(item), detalhe: diff
          });
        }
      }
    });

    listaAnt.forEach((itemAnt, i) => {
      if (!itemAnt || typeof itemAnt !== 'object') return;
      const k = itemAnt.id !== undefined ? String(itemAnt.id) : `idx_${i}`;
      if (!chavesAtuais.has(k)) {
        const resumo = Object.entries(itemAnt)
          .filter(([chave, val]) => typeof val !== 'object' && !['src', 'img', 'imagem', 'foto', 'notaFoto'].includes(chave))
          .slice(0, 5).map(([chave, val]) => `${chave}: ${val}`).join(' • ');
        dbNovo.auditLog.unshift({
          id: 'log_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          dataHora: agora.texto, iso: agora.iso, usuario, acao: 'EXCLUIU',
          modulo: tabela, item: identificarRegistroAuditoria(itemAnt), detalhe: `Registro removido (${resumo})`
        });
      }
    });
  });

  if (dbNovo.auditLog.length > 1000) dbNovo.auditLog = dbNovo.auditLog.slice(0, 1000);
  return dbNovo;
}

function isLoggedIn() { return !!currentUser; }
function isAdmin() { return currentUser && currentUser.role === 'admin'; }
function canWrite() {
  if (!currentUser) return false;
  if (currentUser.role === 'admin') return true;
  const p = currentUser.poderes || {};
  return !!(p.criar || p.editar);
}
function canDelete() {
  if (!currentUser) return false;
  if (currentUser.role === 'admin') return true;
  return !!(currentUser.poderes && currentUser.poderes.excluir);
}

function saveDB(db) {
  if (!canWrite()) {
    alert('Seu perfil é apenas de visualização. Solicite permissão de edição ao administrador.');
    return false;
  }
  normalizarCadastrosObra(db);
  registrarAuditoriaGlobal(db);
  persistMasterDB(db);
  scheduleCloudPush();
  return true;
}

function renderUnifiedChrome() {
  const currentFile = getCurrentPageFile();
  const allowed = currentUser
    ? (isAdmin() ? PORTAL_MODULES.map(m => m.file) : (Array.isArray(currentUser.allowedPages) ? currentUser.allowedPages : []))
    : [];
  const modsVisiveis = PORTAL_MODULES.filter(m => allowed.includes(m.file) && m.file !== 'cadastros.html');

  const headerEl = document.querySelector('header');
  if (headerEl) {
    headerEl.innerHTML = `
      <a class="brand-bar" href="${allowed.includes('index.html') ? 'index.html' : (allowed[0] || 'index.html')}">
        <div class="brand-mark"><img src="icon-192.png" alt="Mirante Amay"></div>
        <div class="brand-text">
          <h1>MIRANTE AMAY</h1>
          <span>Refúgio • Serra João do Vale • RN</span>
        </div>
      </a>
      <nav class="header-nav auth-only">
        ${modsVisiveis.map(m => `<a class="header-link ${currentFile === m.file ? 'active' : ''}" href="${m.file}">${m.label}</a>`).join('')}
      </nav>
      <div class="header-actions">
        <span id="session-badge" class="user-pill hidden"></span>
        <div id="extra-header-slot" style="display:inline-flex; gap:6px;"></div>
        <div class="admin-dropdown auth-only admin-only">
          <button type="button" class="btn-top" onclick="toggleUnifiedAdminMenu(event)">⚙️ Gestão ▾</button>
          <div id="unified-admin-menu" class="admin-dropdown-menu hidden">
            <a href="cadastros.html">⚙️ Cadastros &amp; Produtos</a>
            <a href="cadastros.html#tab-usuarios">🔐 Usuários &amp; Poderes</a>
            <a href="cadastros.html#tab-auditoria">🕵️ Tabela de Auditoria</a>
            <a href="cadastros.html#tab-identidade">🖼️ Fotos do Carrossel</a>
            <button type="button" onclick="exportBackup()">⬇ Exportar Backup</button>
            <button type="button" onclick="triggerGlobalRestore()">⬆ Restaurar Backup</button>
          </div>
        </div>
        <button id="btn-header-login" class="btn-top btn-login-accent" onclick="abrirModalLogin()">🔐 Entrar</button>
        <button id="btn-header-logout" class="btn-top hidden" onclick="fazerLogout()">Sair</button>
      </div>
    `;
  }

  const bottomEl = document.querySelector('nav.bottom-nav');
  if (bottomEl) {
    bottomEl.innerHTML = modsVisiveis.map(m => `
      <a class="b-nav-item ${currentFile === m.file ? 'active' : ''}" href="${m.file}">${m.icon}<span>${m.label}</span></a>
    `).join('');
  }
}

function toggleUnifiedAdminMenu(e) {
  e.stopPropagation();
  const m = document.getElementById('unified-admin-menu');
  if (m) m.classList.toggle('hidden');
}
document.addEventListener('click', () => {
  const m = document.getElementById('unified-admin-menu');
  if (m) m.classList.add('hidden');
});

function checkAuthSession(requireAuth = false, requireAdmin = false) {
  const parsed = getAuthCookie();
  currentUser = null;
  if (parsed) {
    try {
      const db = loadDB();
      const found = db.usuarios.find(u =>
        (parsed.id && u.id === parsed.id) ||
        (parsed.login && u.login.toLowerCase() === String(parsed.login).toLowerCase())
      );
      if (found) {
        currentUser = found;
        setAuthCookie({ id: found.id, login: found.login }, 180);
      }
    } catch {}
  }

  renderUnifiedChrome();
  applyBrandIdentity();

  const currentFile = getCurrentPageFile();

  if (requireAuth && !currentUser) {
    window.location.href = 'index.html';
    return false;
  }

  if (currentUser && !isAdmin() && Array.isArray(currentUser.allowedPages) && currentUser.allowedPages.length) {
    if (!currentUser.allowedPages.includes(currentFile)) {
      window.location.replace(currentUser.allowedPages[0]);
      return false;
    }
  }

  if (requireAdmin && !isAdmin()) {
    alert('Acesso restrito a administradores.');
    window.location.href = 'index.html';
    return false;
  }

  const body = document.body;
  body.classList.remove('guest-mode', 'viewer-mode', 'admin-mode', 'no-create', 'no-edit', 'no-delete');

  const badge = document.getElementById('session-badge');
  const btnLogin = document.getElementById('btn-header-login');
  const btnLogout = document.getElementById('btn-header-logout');

  if (!currentUser) {
    body.classList.add('guest-mode');
    if (badge) badge.classList.add('hidden');
    if (btnLogin) btnLogin.classList.remove('hidden');
    if (btnLogout) btnLogout.classList.add('hidden');
  } else {
    body.classList.add(canWrite() ? 'admin-mode' : 'viewer-mode');
    const pwr = currentUser.poderes || {};
    if (!pwr.criar) body.classList.add('no-create');
    if (!pwr.editar) body.classList.add('no-edit');
    if (!pwr.excluir) body.classList.add('no-delete');

    if (badge) {
      badge.innerText = `${isAdmin() ? '🛡️' : '👤'} ${currentUser.nome}`;
      badge.classList.remove('hidden');
    }
    if (btnLogin) btnLogin.classList.add('hidden');
    if (btnLogout) btnLogout.classList.remove('hidden');
    injectGlobalSearchButton();
    ensureSyncBadgeInHeader();
  }
  return true;
}

function abrirModalLogin(targetHref = null) {
  if (targetHref) pendingRedirectUrl = targetHref;
  const err = document.getElementById('login-erro-msg');
  if (err) err.classList.add('hidden');
  const modal = document.getElementById('modal-login');
  if (!modal) { window.location.href = 'index.html'; return; }
  document.getElementById('login-user-input').value = '';
  document.getElementById('login-pass-input').value = '';
  modal.classList.remove('hidden');
  setTimeout(() => document.getElementById('login-user-input').focus(), 80);
}

function autenticarUsuario() {
  const login = document.getElementById('login-user-input').value.trim().toLowerCase();
  const senha = document.getElementById('login-pass-input').value;
  const db = loadDB();
  const user = db.usuarios.find(u => u.login.toLowerCase() === login && u.senha === senha);
  if (!user) {
    const err = document.getElementById('login-erro-msg');
    err.innerText = 'Usuário ou senha inválidos.';
    err.classList.remove('hidden');
    return;
  }
  currentUser = user;
  const keepLoggedEl = document.getElementById('login-keep-logged');
  const keepDays = (!keepLoggedEl || keepLoggedEl.checked) ? 180 : 1;
  setAuthCookie({ id: user.id, login: user.login }, keepDays);
  document.getElementById('modal-login').classList.add('hidden');

  if (!isAdmin() && Array.isArray(user.allowedPages) && !user.allowedPages.includes('index.html') && user.allowedPages.length) {
    window.location.href = user.allowedPages[0];
    return;
  }
  if (pendingRedirectUrl && pendingRedirectUrl !== 'index.html') {
    const dest = pendingRedirectUrl;
    pendingRedirectUrl = null;
    window.location.href = dest;
    return;
  }

  checkAuthSession(false, false);
  if (typeof renderHomePage === 'function') renderHomePage();
  pullFromCloud(true);
}

function fazerLogout() {
  currentUser = null;
  pendingRedirectUrl = null;
  clearAuthCookie();
  window.location.href = 'index.html';
}

function toggleFormBox(id, forceOpen = null) {
  const el = document.getElementById(id);
  if (!el) return;
  if (forceOpen === true) el.classList.remove('hidden');
  else if (forceOpen === false) el.classList.add('hidden');
  else el.classList.toggle('hidden');
  if (!el.classList.contains('hidden')) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function applyBrandIdentity() {
  const db = loadDB();
  document.querySelectorAll('.brand-mark img').forEach(img => { img.src = db.siteIcon || 'icon-192.png'; });
  document.querySelectorAll('.brand-text h1').forEach(el => { el.innerText = db.siteTitle || 'MIRANTE AMAY'; });
  document.querySelectorAll('.brand-text span').forEach(el => { el.innerText = db.siteSubtitle || 'Refúgio • Serra João do Vale • RN'; });
  document.querySelectorAll('.hero-logo-pill img, .login-logo-img').forEach(img => { img.src = db.siteLogo || 'logo.png'; });
}

function fmtBRL(v) {
  return (Number(v) || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatDate(iso) {
  if (!iso) return '';
  const p = iso.split('-');
  return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
}

function renderBars(elId, mapObj, fmtFn, color, emptyMsg) {
  const el = document.getElementById(elId);
  if (!el) return;
  const entries = Object.entries(mapObj).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    el.innerHTML = `<p style="color:var(--muted); font-size:0.83rem; margin:0;">${emptyMsg}</p>`;
    return;
  }
  const max = entries[0][1] || 1;
  el.innerHTML = entries.map(([k, v]) => `
    <div class="bar-row">
      <div class="bar-label"><span>${k}</span><span>${fmtFn(v)}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${(v / max * 100).toFixed(1)}%; background:${color};"></div></div>
    </div>
  `).join('');
}

function getPriceStats(historico = [], fallbackPrice = 0) {
  const valid = (historico || []).filter(h => (Number(h.unit) || Number(h.total) || 0) > 0);
  if (!valid.length) return { ultimo: fallbackPrice, menor: fallbackPrice, menorLocal: '', media: fallbackPrice, variacaoPct: 0, count: 0 };
  const sorted = [...valid].sort((a, b) => (b.data || '').localeCompare(a.data || ''));
  const getVal = (h) => (Number(h.unit) > 0 ? Number(h.unit) : Number(h.total));
  const ultimo = getVal(sorted[0]);
  let menor = ultimo, menorLocal = sorted[0].fornecedor || '', soma = 0;
  sorted.forEach(h => {
    const v = getVal(h);
    soma += v;
    if (v < menor) { menor = v; menorLocal = h.fornecedor || ''; }
  });
  const media = soma / sorted.length;
  const anterior = sorted.length > 1 ? getVal(sorted[1]) : ultimo;
  const variacaoPct = anterior > 0 ? ((ultimo - anterior) / anterior) * 100 : 0;
  return { ultimo, menor, menorLocal, media, variacaoPct, count: sorted.length };
}

function getRateioSummary(db) {
  const socios = db.rateioSocios || ['Mavi', 'Jedson', 'Judson', 'Manel'];
  const resumo = {};
  socios.forEach(s => { resumo[s] = { nome: s, devido: 0, pagoReembolsado: 0, saldo: 0, detalhes: [] }; });
  const regrasMap = {};
  (db.rateioRegras || []).forEach(r => { regrasMap[r.id] = r; });
  const etapaRegraMap = {};
  (db.etapas || []).forEach(e => { etapaRegraMap[e.nome] = e.rateioId || 'rat_mavi_100'; });

  (db.compras || []).forEach(c => {
    const val = Number(c.valor) || 0;
    if (val <= 0) return;
    const regra = regrasMap[c.rateioId || etapaRegraMap[c.etapa] || 'rat_mavi_100'];
    if (!regra || !regra.cotas) return;
    Object.entries(regra.cotas).forEach(([socio, pct]) => {
      const p = Number(pct) || 0;
      if (p <= 0) return;
      if (!resumo[socio]) resumo[socio] = { nome: socio, devido: 0, pagoReembolsado: 0, saldo: 0, detalhes: [] };
      const cotaVal = val * (p / 100);
      resumo[socio].devido += cotaVal;
      resumo[socio].detalhes.push({ data: c.data, frente: c.etapa, desc: `${c.item} (${p}% de ${fmtBRL(val)})`, valor: cotaVal });
    });
  });

  (db.financas || []).filter(f => f.tipo === 'Despesa' && f.rateioId).forEach(f => {
    const val = Number(f.valor) || 0;
    const regra = regrasMap[f.rateioId];
    if (!regra || !regra.cotas || val <= 0) return;
    Object.entries(regra.cotas).forEach(([socio, pct]) => {
      const p = Number(pct) || 0;
      if (p <= 0) return;
      if (!resumo[socio]) resumo[socio] = { nome: socio, devido: 0, pagoReembolsado: 0, saldo: 0, detalhes: [] };
      const cotaVal = val * (p / 100);
      resumo[socio].devido += cotaVal;
      resumo[socio].detalhes.push({ data: f.data, frente: f.categoria, desc: `${f.descricao} (${p}% de ${fmtBRL(val)})`, valor: cotaVal });
    });
  });

  (db.financas || []).filter(f => f.tipo === 'Receita').forEach(r => {
    const val = Number(r.valor) || 0;
    const descLow = `${r.descricao || ''} ${r.categoria || ''}`.toLowerCase();
    socios.forEach(s => { if (s !== 'Mavi' && descLow.includes(s.toLowerCase())) resumo[s].pagoReembolsado += val; });
  });

  Object.values(resumo).forEach(item => { item.saldo = item.pagoReembolsado - item.devido; });
  return resumo;
}

function getConsolidatedFinancials(db) {
  const idsCompras = new Set((db.compras || []).map(c => String(c.id)));
  const receitas = (db.financas || []).filter(f => f.tipo === 'Receita').reduce((s, f) => s + (Number(f.valor) || 0), 0);
  const despDiretas = (db.financas || []).filter(f => f.tipo === 'Despesa').reduce((s, f) => s + (Number(f.valor) || 0), 0);
  const despObra = (db.compras || []).reduce((s, c) => s + (Number(c.valor) || 0), 0);
  const despPomar = (db.plantas || []).reduce((s, p) => s + (p.historico || []).reduce((a, h) => a + (Number(h.custo) || 0), 0), 0);
  const despAgua = (db.agua || []).reduce((s, a) => s + (Number(a.valor) || 0), 0);
  // Soma apenas pagamentos de equipe que NÃO estão lançados em db.compras (evita dupla contagem)
  const despEquipe = (db.pagamentosTrab || [])
    .filter(p => !(p.compraVinculadaId && idsCompras.has(String(p.compraVinculadaId))))
    .reduce((s, p) => s + (Number(p.valor) || 0), 0);
  const despCasa = (db.casa || []).reduce((s, c) => s + (Number(c.valor) || 0), 0);
  const despVeic = (db.abastecimentos || []).reduce((s, a) => s + (Number(a.total) || 0), 0);
  const totalSaidas = despDiretas + despObra + despPomar + despAgua + despEquipe + despCasa + despVeic;
  return {
    receitas, totalSaidas, saldo: receitas - totalSaidas,
    porArea: { 'Obras': despObra, 'Pomar': despPomar, 'Água': despAgua, 'Equipe (Extra Obra)': despEquipe, 'Imóveis': despCasa, 'Frota': despVeic, 'Direto': despDiretas }
  };
}

function ensureQuickAddModal() {
  if (document.getElementById('modal-quick-add')) return;
  const modal = document.createElement('div');
  modal.id = 'modal-quick-add';
  modal.className = 'modal-backdrop hidden';
  modal.onclick = (e) => { if (e.target === modal) fecharQuickAdd(); };
  modal.innerHTML = `
    <div class="modal-card" style="max-width:520px;">
      <div class="card-header"><h2 id="quick-add-title">Opções da Lista</h2><button class="action-btn del-link" onclick="fecharQuickAdd()">Fechar ✕</button></div>
      <div style="background:var(--bg); border:1px solid var(--border); border-radius:12px; padding:12px; margin-bottom:14px;">
        <div style="margin-bottom:8px;"><label id="quick-add-label">Nova opção</label><input type="text" id="quick-add-input" placeholder="Digite o nome..." onkeydown="if(event.key==='Enter')confirmarQuickAdd()"></div>
        <div id="quick-add-extra" class="hidden" style="margin-bottom:8px;"><label id="quick-add-extra-label">Informação complementar</label><input type="text" id="quick-add-extra-input" placeholder="" onkeydown="if(event.key==='Enter')confirmarQuickAdd()"></div>
        <button class="btn-primary" onclick="confirmarQuickAdd()">+ Adicionar e Selecionar</button>
      </div>
      <div id="quick-add-existing-list" style="max-height:240px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;"></div>
    </div>
  `;
  document.body.appendChild(modal);
}

function fecharQuickAdd() {
  const m = document.getElementById('modal-quick-add');
  if (m) m.classList.add('hidden');
  quickAddContext = null;
}

function renderQuickAddExistingList() {
  const listEl = document.getElementById('quick-add-existing-list');
  if (!listEl || !quickAddContext) return;
  const db = loadDB();
  let items = typeof quickAddContext.getItems === 'function'
    ? (quickAddContext.getItems(db) || [])
    : (quickAddContext.listKey ? (db[quickAddContext.listKey] || []).map((val, idx) => ({ id: idx, label: val, value: val })) : []);

  listEl.innerHTML = items.length ? items.map((it, idx) => `
    <div style="display:flex; align-items:center; gap:6px; background:#fff; border:1px solid var(--border); border-radius:10px; padding:6px 8px;">
      <input type="text" id="qa-edit-inp-${idx}" value="${String(it.label).replace(/"/g, '&quot;')}" style="padding:6px 8px; font-size:0.84rem; border-radius:8px;">
      <button type="button" class="action-btn" style="color:var(--forest);" onclick="salvarEdicaoQuickAdd(${idx})">Salvar</button>
      <button type="button" class="action-btn del-link" onclick="excluirItemQuickAdd(${idx})">✕</button>
    </div>
  `).join('') : '<div style="font-size:0.8rem; color:var(--muted); padding:8px;">Nenhuma opção cadastrada.</div>';
}

function abrirQuickAdd(opts) {
  if (!canWrite()) return alert('Sem permissão para editar listas.');
  ensureQuickAddModal();
  quickAddContext = opts;
  document.getElementById('quick-add-title').innerText = opts.title || 'Opções da Lista';
  document.getElementById('quick-add-label').innerText = opts.label || 'Nova opção';
  const inp = document.getElementById('quick-add-input');
  inp.value = '';
  inp.placeholder = opts.placeholder || 'Digite aqui...';
  const extraBox = document.getElementById('quick-add-extra');
  const extraInp = document.getElementById('quick-add-extra-input');
  if (opts.extraLabel) {
    document.getElementById('quick-add-extra-label').innerText = opts.extraLabel;
    extraInp.value = '';
    extraInp.placeholder = opts.extraPlaceholder || '';
    extraBox.classList.remove('hidden');
  } else {
    extraBox.classList.add('hidden');
  }
  renderQuickAddExistingList();
  document.getElementById('modal-quick-add').classList.remove('hidden');
  setTimeout(() => inp.focus(), 60);
}

function confirmarQuickAdd() {
  if (!quickAddContext) return;
  const val = document.getElementById('quick-add-input').value.trim();
  const extraVal = document.getElementById('quick-add-extra-input').value.trim();
  if (!val) return alert('Digite um valor.');
  const db = loadDB();
  let selectedValue = val;
  if (typeof quickAddContext.onSave === 'function') {
    const res = quickAddContext.onSave(db, val, extraVal);
    if (res === false) return;
    if (typeof res === 'string') selectedValue = res;
  } else if (quickAddContext.listKey) {
    db[quickAddContext.listKey] = db[quickAddContext.listKey] || [];
    if (!db[quickAddContext.listKey].includes(val)) db[quickAddContext.listKey].push(val);
  }
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === 'function') quickAddContext.onAfterRender(db);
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
  if (typeof quickAddContext.onEdit === 'function') {
    const items = quickAddContext.getItems(db);
    if (quickAddContext.onEdit(db, items[idx], novoNome) === false) return;
  } else if (quickAddContext.listKey) {
    db[quickAddContext.listKey][idx] = novoNome;
  }
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === 'function') quickAddContext.onAfterRender(db);
  renderQuickAddExistingList();
}

function excluirItemQuickAdd(idx) {
  if (!quickAddContext || !canDelete()) return alert('Sem permissão para excluir.');
  if (!confirm('Excluir esta opção?')) return;
  const db = loadDB();
  if (typeof quickAddContext.onDelete === 'function') {
    const items = quickAddContext.getItems(db);
    if (quickAddContext.onDelete(db, items[idx]) === false) return;
  } else if (quickAddContext.listKey) {
    db[quickAddContext.listKey].splice(idx, 1);
  }
  if (!saveDB(db)) return;
  if (typeof quickAddContext.onAfterRender === 'function') quickAddContext.onAfterRender(db);
  renderQuickAddExistingList();
}

async function exportBackup() {
  if (!isAdmin()) return;
  const idbData = await loadFromIndexedDB();
  const db = idbData ? normalizeDBStructure(idbData) : loadDB();
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${new Date().toISOString().slice(0,10).replace(/-/g,'_')}_MIRANTE_AMAY_BACKUP.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

function triggerGlobalRestore() {
  let inp = document.getElementById('global-import-json');
  if (!inp) {
    inp = document.createElement('input');
    inp.type = 'file'; inp.id = 'global-import-json'; inp.accept = '.json,application/json'; inp.className = 'hidden';
    inp.onchange = importBackup;
    document.body.appendChild(inp);
  }
  inp.value = '';
  inp.click();
}

function importBackup(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = async (e) => {
    try {
      const parsed = normalizeDBStructure(JSON.parse(e.target.result));
      persistMasterDB(parsed);
      setSyncMeta({ updatedAt: Date.now() });
      await pushToCloudNow();
      alert('Backup restaurado e sincronizado com sucesso!');
      window.location.reload();
    } catch { alert('Arquivo JSON inválido.'); }
  };
  r.readAsText(file);
}

/* ===== UPLOAD DIRETO PARA O CLOUDFLARE R2 (10 GB) EM ALTA QUALIDADE ===== */
async function uploadDataUrlToR2(dataUrl) {
  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dataUrl })
    });
    const data = await res.json();
    if (data && data.ok && data.url) return data.url;
  } catch {}
  return dataUrl; // Fallback offline: mantém Base64 no IndexedDB até sincronizar
}

function compressImageFile(file, maxW = 1920, quality = 0.90) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const finalUrl = await uploadDataUrlToR2(dataUrl);
        resolve(finalUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

function readImagePreserveAlpha(file, maxW = 1000) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement('canvas');
        let w = img.width, h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        canvas.width = w; canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/png');
        const finalUrl = await uploadDataUrlToR2(dataUrl);
        resolve(finalUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

let activePasteFileInput = null;
function assignFilesToInput(input, newFiles) {
  if (!input || !newFiles || !newFiles.length) return;
  const dt = new DataTransfer();
  if (input.multiple && input.files && input.files.length) Array.from(input.files).forEach(f => dt.items.add(f));
  (input.multiple ? newFiles : [newFiles[0]]).forEach(f => dt.items.add(f));
  input.files = dt.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function initImagePasteSupport() {
  document.querySelectorAll('input[type="file"][accept*="image"]').forEach(inp => {
    if (inp.dataset.pasteEnhanced === '1') return;
    inp.dataset.pasteEnhanced = '1';
    const box = document.createElement('div');
    box.className = 'paste-photo-box';
    box.tabIndex = 0;
    inp.parentNode.insertBefore(box, inp);
    box.appendChild(inp);

    const hint = document.createElement('div');
    hint.className = 'paste-photo-hint';
    hint.innerHTML = `<span>📋 Pressione <span class="paste-kbd">Ctrl + V</span> para colar imagem</span>`;
    box.appendChild(hint);

    box.addEventListener('click', () => { activePasteFileInput = inp; });
  });
}

document.addEventListener('paste', (e) => {
  const cd = e.clipboardData;
  if (!cd || !cd.items) return;
  const imgFiles = [];
  for (let i = 0; i < cd.items.length; i++) {
    const it = cd.items[i];
    if (it.kind === 'file' && it.type.startsWith('image/')) {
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

document.addEventListener('DOMContentLoaded', initImagePasteSupport);

const SYNC_META_KEY = 'mirante_amay_sync_meta';
let syncPushTimer = null;
let syncInFlight = false;

function getSyncMeta() {
  try { return JSON.parse(localStorage.getItem(SYNC_META_KEY) || '{"updatedAt":0}'); }
  catch { return { updatedAt: 0 }; }
}
function setSyncMeta(meta) {
  try { localStorage.setItem(SYNC_META_KEY, JSON.stringify(meta)); } catch {}
}

function ensureSyncBadgeInHeader() {
  const actions = document.querySelector('.header-actions');
  if (!actions || document.getElementById('cloud-sync-badge')) return;
  const pill = document.createElement('button');
  pill.id = 'cloud-sync-badge';
  pill.type = 'button';
  pill.className = 'sync-pill auth-only local-only';
  pill.innerText = '☁️ Sync';
  pill.onclick = () => pullFromCloud(false);
  actions.insertBefore(pill, actions.firstChild);
}

function setSyncStatusUI(state, text) {
  const pill = document.getElementById('cloud-sync-badge');
  if (!pill) return;
  pill.classList.remove('synced', 'syncing', 'local-only', 'error');
  pill.classList.add(state);
  pill.innerText = text;
}

function refreshActivePageViews() {
  if (typeof renderHomePage === 'function') renderHomePage();
  if (typeof renderAllObras === 'function') renderAllObras();
  if (typeof renderAllCadastros === 'function') renderAllCadastros();
  if (typeof renderAllAgua === 'function') renderAllAgua();
  if (typeof renderAllEquipe === 'function') renderAllEquipe();
  if (typeof renderAllImoveis === 'function') renderAllImoveis();
  if (typeof renderAllPomar === 'function') renderAllPomar();
  if (typeof renderAllFrota === 'function') renderAllFrota();
  if (typeof renderAllSaude === 'function') renderAllSaude();
  if (typeof renderAllFinanceiro === 'function') renderAllFinanceiro();
  if (typeof renderAllIdeias === 'function') renderAllIdeias();
}

async function pullFromCloud(silent = true) {
  if (!isLoggedIn()) return false;
  ensureSyncBadgeInHeader();
  if (!silent) setSyncStatusUI('syncing', '🔄 Sincronizando...');
  try {
    const res = await fetch('/api/sync', { method: 'GET', cache: 'no-store' });
    const data = await res.json();
    const localTs = Number(getSyncMeta().updatedAt) || 0;
    const cloudTs = Number(data.updatedAt) || 0;

    if (data.empty || !data.db) {
      if (canWrite()) await pushToCloudNow();
      return true;
    }
    if (cloudTs > localTs) {
      const normalized = normalizeDBStructure(data.db);
      persistMasterDB(normalized);
      setSyncMeta({ updatedAt: cloudTs });
      refreshActivePageViews();
      setSyncStatusUI('synced', '☁️ Sincronizado');
    } else if (localTs > cloudTs && canWrite()) {
      await pushToCloudNow();
    } else {
      setSyncStatusUI('synced', '☁️ Sincronizado');
    }
    return true;
  } catch {
    setSyncStatusUI('error', '⚠️ Offline');
    return false;
  }
}

async function pushToCloudNow() {
  if (!canWrite() || syncInFlight) return false;
  syncInFlight = true;
  setSyncStatusUI('syncing', '☁️ Enviando...');
  try {
    const db = loadDB();
    const ts = Number(getSyncMeta().updatedAt) || Date.now();
    const res = await fetch('/api/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ updatedAt: ts, updatedBy: currentUser ? currentUser.login : 'mavi', db })
    });
    const data = await res.json();
    if (data && data.db) {
      const normalized = normalizeDBStructure(data.db);
      persistMasterDB(normalized);
    }
    setSyncMeta({ updatedAt: data.updatedAt || ts });
    setSyncStatusUI('synced', '☁️ Sincronizado');
    syncInFlight = false;
    return true;
  } catch {
    setSyncStatusUI('error', '⚠️ Erro Sync');
    syncInFlight = false;
    return false;
  }
}

function scheduleCloudPush() {
  if (!canWrite()) return;
  setSyncMeta({ updatedAt: Date.now() });
  setSyncStatusUI('syncing', '⏳ Salvando...');
  if (syncPushTimer) clearTimeout(syncPushTimer);
  syncPushTimer = setTimeout(() => { pushToCloudNow(); }, 700);
}

function getStorageUsageStats() {
  try {
    const raw = JSON.stringify(loadDB());
    const mb = new Blob([raw]).size / (1024 * 1024);
    return { mb, pctLocal: Math.min(100, Math.round((mb / 25) * 100)) };
  } catch { return { mb: 0, pctLocal: 0 }; }
}

function getSmartAlerts(db) {
  const alerts = [];
  const today = new Date().toISOString().slice(0, 10);
  const pendAbertas = (db.pendenciasObra || []).filter(p => p.status !== 'Resolvida');
  const atrasadas = pendAbertas.filter(p => p.prazo && p.prazo < today);
  if (atrasadas.length) alerts.push({ level: 'danger', icon: '🚨', text: `${atrasadas.length} pendência(s) com prazo vencido`, href: 'obras.html', action: 'Ver' });
  else if (pendAbertas.length) alerts.push({ level: 'warn', icon: '⚠️', text: `${pendAbertas.length} pendência(s) em aberto`, href: 'obras.html', action: 'Abrir' });
  if (!alerts.length) alerts.push({ level: 'ok', icon: '✅', text: 'Nenhuma pendência crítica em aberto.', href: 'obras.html', action: 'Obras' });
  return alerts;
}

function injectGlobalSearchButton() {
  const actions = document.querySelector('.header-actions');
  if (!actions || document.getElementById('btn-global-search')) return;
  const btn = document.createElement('button');
  btn.id = 'btn-global-search';
  btn.type = 'button';
  btn.className = 'cmd-search-btn auth-only';
  btn.innerHTML = '🔍 Buscar <span class="cmd-kbd">Ctrl+K</span>';
  btn.onclick = () => abrirBuscaGlobal();
  actions.insertBefore(btn, actions.firstChild);
}

function abrirBuscaGlobal() {
  if (!isLoggedIn()) return;
  let modal = document.getElementById('modal-global-search');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal-global-search';
    modal.className = 'modal-backdrop hidden';
    modal.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden'); };
    modal.innerHTML = `
      <div class="modal-card" style="max-width:660px;">
        <div class="card-header"><h2>🔍 Busca Global</h2><button class="action-btn del-link" onclick="document.getElementById('modal-global-search').classList.add('hidden')">Esc ✕</button></div>
        <input type="text" id="global-search-input" placeholder="Pesquisar em compras, RDO, produtos, ideias, equipe..." oninput="runGlobalSearch(this.value)" style="margin-bottom:12px;">
        <div id="global-search-results" style="max-height:55vh; overflow-y:auto;"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  modal.classList.remove('hidden');
  const inp = document.getElementById('global-search-input');
  inp.value = '';
  document.getElementById('global-search-results').innerHTML = '';
  setTimeout(() => inp.focus(), 60);
}

function runGlobalSearch(query) {
  const el = document.getElementById('global-search-results');
  const q = (query || '').trim().toLowerCase();
  if (!el || !q) return;
  const db = loadDB();
  const hits = [];
  (db.compras || []).forEach(c => { if (`${c.item} ${c.forn} ${c.etapa}`.toLowerCase().includes(q)) hits.push({ area: '🧱 Compra', title: `${c.item} (${fmtBRL(c.valor)})`, sub: `${formatDate(c.data)} • ${c.etapa}`, href: 'obras.html' }); });
  (db.rdo || []).forEach(r => { if (`${r.frente} ${r.atividades} ${r.equipe}`.toLowerCase().includes(q)) hits.push({ area: '📋 RDO', title: `${r.frente} • ${formatDate(r.data)}`, sub: r.atividades.slice(0, 80), href: 'obras.html' }); });
  (db.ideias || []).forEach(i => { if (`${i.titulo} ${i.categoria} ${i.desc}`.toLowerCase().includes(q)) hits.push({ area: '💡 Ideia', title: i.titulo, sub: i.categoria, href: 'ideias.html' }); });
  (db.produtos || []).forEach(p => { if (`${p.nome} ${p.marca}`.toLowerCase().includes(q)) hits.push({ area: '📦 Produto', title: `${p.nome} (${fmtBRL(p.preco)})`, sub: p.categoria, href: 'cadastros.html' }); });
  el.innerHTML = hits.length ? hits.slice(0, 30).map(h => `<a class="cmd-result-item" href="${h.href}"><div><strong>${h.title}</strong><div style="font-size:0.75rem;color:var(--muted)">${h.sub}</div></div><span class="cmd-tag">${h.area}</span></a>`).join('') : '<div class="empty-state">Nenhum resultado.</div>';
}

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && isLoggedIn()) { e.preventDefault(); abrirBuscaGlobal(); }
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

window.addEventListener('DOMContentLoaded', async () => {
  const idbData = await loadFromIndexedDB();
  if (idbData) {
    memoryDBCache = normalizeDBStructure(idbData);
    refreshActivePageViews();
  }
  if (isLoggedIn()) pullFromCloud(true);
});
