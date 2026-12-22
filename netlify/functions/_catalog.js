// Base oficial do servidor — valida preços, pesos, estoque no Supabase (com fallback local) e cota no Melhor Envio v2
const STORE_RULES = {
  storeName: "CK Collection",
  originCep: (process.env.ORIGIN_CEP || "89182000").replace(/\D/g, ""),
  freeShippingThreshold: 299.00,
  couponCode: "CK10",
  couponDiscountRate: 0.10,
  pixDiscountRate: 0.05,
  installmentsMax: 3
};

const SERVER_PRODUCTS = [{"id":1,"sku":"CK-01","name":"Conjunto Trick Nick","price":99.99,"weightGrams":300,"stockBySize":null},{"id":2,"sku":"CK-02","name":"Conjunto em Algodão","price":64.9,"weightGrams":300,"stockBySize":null},{"id":3,"sku":"CK-03","name":"Conjunto Vida Fit","price":264.8,"weightGrams":420,"stockBySize":null},{"id":4,"sku":"CK-04","name":"Legging de Poliamida","price":79.99,"weightGrams":320,"stockBySize":null},{"id":5,"sku":"CK-05","name":"Conjunto Polo com Bermuda","price":99.99,"weightGrams":320,"stockBySize":null},{"id":6,"sku":"CK-06","name":"Conjunto Polo com Bermuda","price":99.99,"weightGrams":320,"stockBySize":null},{"id":7,"sku":"CK-07","name":"Conjunto Polo com Bermuda","price":99.99,"weightGrams":350,"stockBySize":null},{"id":8,"sku":"CK-08","name":"Conjunto Trick Nick Camiseta com Bermuda Estilo Sarja","price":89.99,"weightGrams":300,"stockBySize":null},{"id":9,"sku":"CK-09","name":"Conjunto Trick Nick Camiseta com Bermuda","price":89.99,"weightGrams":330,"stockBySize":null},{"id":10,"sku":"CK-10","name":"Conjunto Trick Nick Camiseta com Bermuda","price":89.99,"weightGrams":330,"stockBySize":null},{"id":11,"sku":"CK-11","name":"Conjunto Trick Nick Gola Polo e Bermuda Estilo Social","price":89.99,"weightGrams":320,"stockBySize":null},{"id":12,"sku":"CK-12","name":"Conjunto Trick Nick Camisa com Bermuda Estilo Social","price":89.99,"weightGrams":320,"stockBySize":null},{"id":13,"sku":"CK-13","name":"Conjunto Trick Nick Camiseta e Bermuda Jeans","price":99.99,"weightGrams":360,"stockBySize":null},{"id":14,"sku":"CK-14","name":"Conjunto Trick Nick Camiseta e Bermuda Estilo Social","price":89.99,"weightGrams":310,"stockBySize":null},{"id":15,"sku":"CK-15","name":"Conjunto Kangulu Camiseta e Bermuda Algodão com Poliéster","price":55.0,"weightGrams":260,"stockBySize":null},{"id":16,"sku":"CK-16","name":"Camiseta Manga Longa Algodão","price":25.0,"weightGrams":160,"stockBySize":null},{"id":17,"sku":"CK-17","name":"Moletinho Tiki Lilki","price":25.0,"weightGrams":200,"stockBySize":null},{"id":18,"sku":"CK-18","name":"Camiseta Migus Algodão","price":20.0,"weightGrams":140,"stockBySize":null},{"id":19,"sku":"CK-19","name":"Bermuda Vida Fit","price":124.99,"weightGrams":250,"stockBySize":null},{"id":20,"sku":"CK-20","name":"Bermuda com Bolsos Laterais Vida Fit","price":109.99,"weightGrams":260,"stockBySize":null},{"id":21,"sku":"CK-21","name":"Bermuda Visco Linho","price":65.0,"weightGrams":260,"stockBySize":null},{"id":22,"sku":"CK-22","name":"Calça Visco Linho","price":85.0,"weightGrams":350,"stockBySize":null},{"id":23,"sku":"CK-23","name":"Bermuda Alfaiataria","price":65.0,"weightGrams":280,"stockBySize":null},{"id":24,"sku":"CK-24","name":"Body Dry Fit","price":44.9,"weightGrams":200,"stockBySize":null},{"id":25,"sku":"CK-25","name":"Macacão de Compressão TIÊ","price":129.99,"weightGrams":380,"stockBySize":null},{"id":26,"sku":"CK-26","name":"Top Vida Fit (Poliamida e Elastano)","price":119.9,"weightGrams":180,"stockBySize":null},{"id":27,"sku":"CK-27","name":"Bermuda VOUG (Elastano e Poliéster)","price":65.0,"weightGrams":220,"stockBySize":null},{"id":28,"sku":"CK-28","name":"Bermuda com Bolso (Poliamida e Elastano)","price":69.99,"weightGrams":250,"stockBySize":null},{"id":29,"sku":"CK-29","name":"Bermuda Feminina Dry Fit","price":89.99,"weightGrams":240,"stockBySize":null},{"id":30,"sku":"CK-30","name":"Legging EVERFIT (Elastano e Poliéster)","price":69.99,"weightGrams":300,"stockBySize":null},{"id":31,"sku":"CK-31","name":"Bermuda com Bolso Vida Fit","price":124.99,"weightGrams":260,"stockBySize":null},{"id":32,"sku":"CK-32","name":"Camiseta Algodão","price":19.99,"weightGrams":160,"stockBySize":null},{"id":33,"sku":"CK-33","name":"Camiseta Algodão","price":19.99,"weightGrams":140,"stockBySize":null},{"id":34,"sku":"CK-34","name":"Camiseta Algodão","price":19.99,"weightGrams":160,"stockBySize":null},{"id":35,"sku":"CK-35","name":"Pijama Brilha no Escuro","price":49.99,"weightGrams":250,"stockBySize":null},{"id":36,"sku":"CK-36","name":"Conjunto Trick Nick Ciganinha","price":74.99,"weightGrams":280,"stockBySize":null},{"id":37,"sku":"CK-37","name":"Conjunto Trick Nick Ciganinha","price":74.9,"weightGrams":290,"stockBySize":null},{"id":38,"sku":"CK-38","name":"Conjunto Trick Nick Camiseta e Shorts Saia Tule","price":89.99,"weightGrams":260,"stockBySize":null},{"id":39,"sku":"CK-39","name":"Conjunto Trick Nick Camiseta e Shorts Saia em Tule","price":89.99,"weightGrams":260,"stockBySize":null},{"id":40,"sku":"CK-40","name":"Conjunto Trick Nick Camiseta e Shorts Jeans","price":89.99,"weightGrams":300,"stockBySize":{"1":1,"2":2}},{"id":41,"sku":"CK-41","name":"Conjunto Rovi Kids Camiseta e Shorts","price":64.9,"weightGrams":260,"stockBySize":null},{"id":42,"sku":"CK-42","name":"Conjunto Rovi Kids Camiseta e Shorts","price":64.9,"weightGrams":260,"stockBySize":null},{"id":43,"sku":"CK-43","name":"Conjunto Rovi Kids Camiseta e Shorts","price":64.9,"weightGrams":270,"stockBySize":null},{"id":44,"sku":"CK-44","name":"Conjunto Rovi Kids Camiseta e Shorts","price":64.9,"weightGrams":220,"stockBySize":null},{"id":45,"sku":"CK-45","name":"Conjunto Trick Nick Camiseta e Shorts","price":79.99,"weightGrams":270,"stockBySize":null},{"id":46,"sku":"CK-46","name":"Conjunto Trick Nick Camiseta e Shorts Jeans","price":89.99,"weightGrams":320,"stockBySize":null},{"id":47,"sku":"CK-47","name":"Conjunto Trick Nick Camiseta Manga Longa e Shorts Saia Jeans","price":89.99,"weightGrams":340,"stockBySize":null},{"id":48,"sku":"CK-48","name":"Conjunto Trick Nick Camiseta Manga Longa e Saia Jeans","price":79.99,"weightGrams":330,"stockBySize":null},{"id":49,"sku":"CK-49","name":"Conjunto Trick Nick","price":65.99,"weightGrams":260,"stockBySize":null},{"id":50,"sku":"CK-50","name":"Conjunto Trick Nick","price":65.99,"weightGrams":250,"stockBySize":null},{"id":51,"sku":"CK-51","name":"Legging Poliéster e Elastano","price":24.0,"weightGrams":180,"stockBySize":null},{"id":52,"sku":"CK-52","name":"Vestido","price":25.0,"weightGrams":180,"stockBySize":null},{"id":53,"sku":"CK-53","name":"Macacão Pelúcia","price":99.99,"weightGrams":520,"stockBySize":null},{"id":54,"sku":"CK-54","name":"Conjunto Moletom","price":74.99,"weightGrams":460,"stockBySize":null},{"id":55,"sku":"CK-55","name":"Conjunto Poliamida e Elastano","price":139.99,"weightGrams":380,"stockBySize":null},{"id":56,"sku":"CK-56","name":"Conjunto Poliéster e Elastano","price":109.99,"weightGrams":380,"stockBySize":null},{"id":57,"sku":"CK-57","name":"Top Vida Fit","price":119.9,"weightGrams":190,"stockBySize":null},{"id":58,"sku":"CK-58","name":"Top Poliamida e Elastano com Detalhe nas Costas","price":69.99,"weightGrams":160,"stockBySize":null},{"id":59,"sku":"CK-59","name":"Top Poliamida e Elastano com Detalhe nas Costas","price":69.99,"weightGrams":170,"stockBySize":null},{"id":60,"sku":"CK-60","name":"Top Tira EVERFIT","price":65.0,"weightGrams":150,"stockBySize":null},{"id":61,"sku":"CK-61","name":"Top EVERFIT (Poliamida e Elastano)","price":65.0,"weightGrams":160,"stockBySize":null},{"id":62,"sku":"CK-62","name":"Top Costas em X EVERFIT (Poliamida e Elastano)","price":65.0,"weightGrams":160,"stockBySize":null},{"id":63,"sku":"CK-63","name":"Top Tira EVERFIT (Poliamida e Elastano)","price":65.0,"weightGrams":155,"stockBySize":null},{"id":64,"sku":"CK-64","name":"Top EVERFIT (Poliamida e Elastano)","price":65.0,"weightGrams":150,"stockBySize":null},{"id":65,"sku":"CK-65","name":"Camiseta Algodão Marvel","price":39.99,"weightGrams":180,"stockBySize":null},{"id":66,"sku":"CK-66","name":"Vestido em Tule","price":129.99,"weightGrams":260,"stockBySize":null},{"id":67,"sku":"CK-67","name":"Vestido em Tule","price":139.99,"weightGrams":270,"stockBySize":null},{"id":68,"sku":"CK-68","name":"Vestido em Tule","price":129.99,"weightGrams":250,"stockBySize":null},{"id":69,"sku":"CK-69","name":"Camiseta Vida Fit Dry Fit","price":79.99,"weightGrams":170,"stockBySize":null},{"id":70,"sku":"CK-70","name":"Body com Bojo","price":19.99,"weightGrams":170,"stockBySize":null},{"id":71,"sku":"CK-71","name":"Body com Bojo","price":20.0,"weightGrams":170,"stockBySize":null},{"id":72,"sku":"CK-72","name":"Babylook Manga Japonesa","price":39.99,"weightGrams":150,"stockBySize":null},{"id":73,"sku":"CK-73","name":"Babylook Viscose","price":19.99,"weightGrams":140,"stockBySize":null},{"id":74,"sku":"CK-74","name":"Babylook Viscose","price":24.99,"weightGrams":145,"stockBySize":null},{"id":75,"sku":"CK-75","name":"Camiseta Masculina","price":44.9,"weightGrams":220,"stockBySize":null}];

const PRODUCT_MAP = new Map(SERVER_PRODUCTS.map(p => [p.id, p]));
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function corsHeaders() {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  };
}

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: corsHeaders(),
    body: JSON.stringify(body)
  };
}

// =========================================================================
// SUPABASE REST HELPERS (compatível com chaves legadas JWT e novas sb_*)
// =========================================================================
function getSupabaseConfig() {
  const url = String(process.env.SUPABASE_URL || "")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/i, "");
  const serviceKey = String(process.env.SUPABASE_SERVICE_ROLE_KEY || "").trim();
  const anonKey = String(process.env.SUPABASE_ANON_KEY || "").trim();
  return { url, serviceKey, anonKey };
}

function buildSupabaseHeaders(apiKey, extra = {}) {
  const headers = {
    "apikey": apiKey,
    "Content-Type": "application/json",
    "Accept": "application/json",
    ...extra
  };
  // Chaves novas (sb_publishable_ / sb_secret_) vão somente no header apikey.
  // Chaves legadas (JWT eyJ...) usam também Authorization: Bearer.
  if (apiKey && !apiKey.startsWith("sb_")) {
    headers["Authorization"] = `Bearer ${apiKey}`;
  }
  return headers;
}

async function supabaseRequest(path, { method = "GET", body = null, useServiceKey = false, extraHeaders = {}, timeoutMs = 7000 } = {}) {
  const { url, serviceKey, anonKey } = getSupabaseConfig();
  if (!url) {
    throw new Error("SUPABASE_URL não configurada.");
  }
  const key = useServiceKey ? serviceKey : (serviceKey || anonKey);
  if (!key) {
    throw new Error(useServiceKey ? "SUPABASE_SERVICE_ROLE_KEY não configurada." : "Chave do Supabase não configurada.");
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${url}/rest/v1${path}`, {
      method,
      headers: buildSupabaseHeaders(key, extraHeaders),
      body: body !== null ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) {
      const detail = (data && (data.message || data.error || data.hint)) || String(text || "").slice(0, 180);
      throw new Error(`Supabase HTTP ${res.status}: ${detail}`);
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function getBrazilDateISO() {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
  } catch (e) {
    return new Date().toISOString().slice(0, 10);
  }
}

function findStockKey(stockObj, targetSize) {
  if (!stockObj || typeof stockObj !== "object" || Array.isArray(stockObj)) return null;
  const keys = Object.keys(stockObj);
  if (keys.length === 0) return null;
  const raw = String(targetSize || "").trim();
  if (!raw) {
    return keys.length === 1 ? keys[0] : null;
  }
  if (Object.prototype.hasOwnProperty.call(stockObj, raw)) return raw;
  const upper = raw.toUpperCase();
  const found = keys.find(k => String(k).trim().toUpperCase() === upper);
  return found !== undefined ? found : null;
}

function normalizeDbProduct(row) {
  const regular = Number(row.preco || 0);
  const promo = Number(row.preco_promocional || 0);
  const hasPromo = Number.isFinite(promo) && promo > 0 && promo < regular;
  const effectivePrice = hasPromo ? promo : regular;

  const rawStock = (row.estoque && typeof row.estoque === "object" && !Array.isArray(row.estoque))
    ? row.estoque
    : {};
  const hasTrackedStock = Object.keys(rawStock).length > 0;
  const fallbackSku = row.codigo_legado != null
    ? `CK-${String(row.codigo_legado).padStart(2, "0")}`
    : `CK-${String(row.id || "").slice(0, 6).toUpperCase()}`;

  return {
    id: String(row.id),
    produto_id: String(row.id),
    codigo_legado: row.codigo_legado != null ? Number(row.codigo_legado) : null,
    sku: String(row.sku || fallbackSku).trim(),
    name: String(row.nome || "Produto").trim(),
    price: Number(effectivePrice.toFixed(2)),
    weightGrams: Math.max(50, Number(row.peso_gramas || 300)),
    stockBySize: hasTrackedStock ? rawStock : null,
    active: row.ativo !== false
  };
}

async function fetchCatalogFromSupabase() {
  const { url, serviceKey, anonKey } = getSupabaseConfig();
  if (!url || (!serviceKey && !anonKey)) return null;

  try {
    const rows = await supabaseRequest(
      "/produtos?select=id,codigo_legado,sku,nome,preco,preco_promocional,peso_gramas,estoque,ativo&ativo=eq.true",
      { useServiceKey: false }
    );
    if (!Array.isArray(rows) || rows.length === 0) return null;

    const byId = new Map();
    const byLegacy = new Map();
    const bySku = new Map();
    for (const row of rows) {
      const prod = normalizeDbProduct(row);
      byId.set(String(prod.id), prod);
      if (prod.codigo_legado != null) byLegacy.set(String(prod.codigo_legado), prod);
      if (prod.sku) bySku.set(prod.sku.toUpperCase(), prod);
    }
    return { byId, byLegacy, bySku, count: rows.length };
  } catch (err) {
    console.warn("Falha ao ler catálogo do Supabase (usando fallback local):", err.message);
    return null;
  }
}

function validateAndHydrateItems(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error("A sacola está vazia.");
  }
  const hydrated = [];
  for (const item of rawItems) {
    const id = Number(item.id);
    const qty = Math.max(1, Math.min(20, parseInt(item.qty, 10) || 1));
    const prod = PRODUCT_MAP.get(id);
    if (!prod) {
      throw new Error(`Produto inválido (ID ${id}).`);
    }
    const size = String(item.size || "").trim();
    const color = String(item.color || "").trim();
    const szKey = findStockKey(prod.stockBySize, size);
    if (szKey !== null) {
      const available = Number(prod.stockBySize[szKey]);
      if (available <= 0) {
        throw new Error(`${prod.name} (Tam ${szKey}) está esgotado no momento.`);
      }
      if (qty > available) {
        throw new Error(`Estoque insuficiente para ${prod.name} (Tam ${szKey}): máximo ${available} un.`);
      }
    }
    hydrated.push({
      id: prod.id,
      produto_id: null,
      codigo_legado: prod.id,
      sku: prod.sku,
      name: prod.name,
      unitPrice: Number(prod.price),
      qty,
      size,
      color,
      weightGrams: Number(prod.weightGrams || 300),
      lineTotal: Number((prod.price * qty).toFixed(2))
    });
  }
  return hydrated;
}

async function validateAndHydrateItemsAsync(rawItems) {
  if (!Array.isArray(rawItems) || rawItems.length === 0) {
    throw new Error("A sacola está vazia.");
  }

  const dbCatalog = await fetchCatalogFromSupabase();
  if (!dbCatalog) {
    return validateAndHydrateItems(rawItems);
  }

  const hydrated = [];
  for (const item of rawItems) {
    const rawId = String(item.id ?? "").trim();
    const rawSku = String(item.sku ?? "").trim().toUpperCase();
    const qty = Math.max(1, Math.min(20, parseInt(item.qty, 10) || 1));

    const prod = dbCatalog.byId.get(rawId)
      || dbCatalog.byLegacy.get(rawId)
      || (rawSku ? dbCatalog.bySku.get(rawSku) : null);

    if (!prod || !prod.active) {
      throw new Error(`Peça indisponível ou removida da loja (${item.sku || rawId}). Atualize a página e revise sua sacola.`);
    }

    const size = String(item.size || "").trim();
    const color = String(item.color || "").trim();
    const szKey = findStockKey(prod.stockBySize, size);
    if (szKey !== null) {
      const available = Number(prod.stockBySize[szKey]);
      if (available <= 0) {
        throw new Error(`${prod.name} (Tam ${szKey}) está esgotado no momento.`);
      }
      if (qty > available) {
        throw new Error(`Estoque insuficiente para ${prod.name} (Tam ${szKey}): máximo ${available} un.`);
      }
    }

    hydrated.push({
      id: prod.id,
      produto_id: prod.produto_id,
      codigo_legado: prod.codigo_legado,
      sku: prod.sku,
      name: prod.name,
      unitPrice: Number(prod.price),
      qty,
      size: size || szKey || "",
      color,
      weightGrams: Number(prod.weightGrams || 300),
      lineTotal: Number((prod.price * qty).toFixed(2))
    });
  }
  return hydrated;
}

// =========================================================================
// PERSISTÊNCIA DE PEDIDOS, BAIXA DE ESTOQUE E FINANCEIRO NO SUPABASE
// =========================================================================
async function saveOrderInSupabase({ mpData, orderCode, customer, address, hydratedItems, totals, matchedShip, method }) {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) {
    return { saved: false, reason: "SUPABASE_SERVICE_ROLE_KEY não configurada." };
  }

  const mpId = String(mpData.id);
  const payload = {
    mp_payment_id: mpId,
    cliente_nome: String(customer.name || "").trim(),
    cliente_email: String(customer.email || "").trim().toLowerCase(),
    cliente_telefone: String(customer.phone || "").replace(/\D/g, ""),
    itens: hydratedItems.map(i => ({
      produto_id: i.produto_id || null,
      codigo_legado: i.codigo_legado != null ? i.codigo_legado : null,
      sku: i.sku || "",
      name: i.name || "",
      unitPrice: Number(i.unitPrice || 0),
      qty: Number(i.qty || 1),
      size: i.size || "",
      color: i.color || "",
      lineTotal: Number(i.lineTotal || 0)
    })),
    subtotal: Number(totals.subtotal || 0),
    frete: Number(totals.shippingCost || 0),
    total: Number(totals.total || 0),
    status: "pendente",
    endereco: {
      orderCode: orderCode || "",
      paymentMethod: method || "",
      couponApplied: totals.couponApplied || "",
      shippingName: matchedShip ? `${matchedShip.company} ${matchedShip.name}`.trim() : "",
      cep: String(address.cep || "").replace(/\D/g, ""),
      street: String(address.street || ""),
      number: String(address.number || ""),
      complement: String(address.complement || ""),
      district: String(address.district || ""),
      city: String(address.city || ""),
      state: String(address.state || "").toUpperCase()
    }
  };

  const inserted = await supabaseRequest("/pedidos?on_conflict=mp_payment_id", {
    method: "POST",
    body: payload,
    useServiceKey: true,
    extraHeaders: { "Prefer": "resolution=ignore-duplicates,return=representation" }
  });

  if (Array.isArray(inserted) && inserted.length > 0) {
    return { saved: true, order: inserted[0] };
  }
  return { saved: true, alreadyExists: true };
}

function safeJsonParse(raw, fallback) {
  if (!raw) return fallback;
  if (typeof raw === "object") return raw;
  try { return JSON.parse(raw); } catch (e) { return fallback; }
}

async function decrementProductStock(item) {
  const qty = Math.max(1, parseInt(item.qty, 10) || 1);
  let queryPath = null;

  if (item.produto_id && UUID_RE.test(String(item.produto_id))) {
    queryPath = `/produtos?id=eq.${encodeURIComponent(item.produto_id)}&select=id,nome,estoque&limit=1`;
  } else if (item.codigo_legado != null && /^\d+$/.test(String(item.codigo_legado))) {
    queryPath = `/produtos?codigo_legado=eq.${encodeURIComponent(item.codigo_legado)}&select=id,nome,estoque&limit=1`;
  } else if (item.id && /^\d+$/.test(String(item.id))) {
    queryPath = `/produtos?codigo_legado=eq.${encodeURIComponent(item.id)}&select=id,nome,estoque&limit=1`;
  } else if (item.sku) {
    queryPath = `/produtos?sku=eq.${encodeURIComponent(item.sku)}&select=id,nome,estoque&limit=1`;
  }

  if (!queryPath) return { updated: false, reason: "sem identificador" };

  const rows = await supabaseRequest(queryPath, { useServiceKey: true });
  if (!Array.isArray(rows) || rows.length === 0) {
    return { updated: false, sku: item.sku || "", reason: "produto não encontrado" };
  }

  const prod = rows[0];
  if (!prod.estoque || typeof prod.estoque !== "object" || Array.isArray(prod.estoque) || Object.keys(prod.estoque).length === 0) {
    return { updated: false, sku: item.sku || "", reason: "sem estoque controlado" };
  }

  const szKey = findStockKey(prod.estoque, item.size);
  if (szKey === null) {
    return { updated: false, sku: item.sku || "", size: item.size || "", reason: "tamanho não controlado" };
  }

  const currentQty = Number(prod.estoque[szKey]);
  if (!Number.isFinite(currentQty)) {
    return { updated: false, sku: item.sku || "", size: szKey, reason: "quantidade inválida" };
  }

  const nextQty = Math.max(0, currentQty - qty);
  const nextEstoque = { ...prod.estoque, [szKey]: nextQty };

  await supabaseRequest(`/produtos?id=eq.${encodeURIComponent(prod.id)}`, {
    method: "PATCH",
    body: { estoque: nextEstoque, atualizado_em: new Date().toISOString() },
    useServiceKey: true
  });

  return { updated: true, sku: item.sku || "", size: szKey, prevQty: currentQty, nextQty };
}

async function finalizePaidOrderInSupabase(mpData) {
  const { url, serviceKey } = getSupabaseConfig();
  if (!url || !serviceKey) {
    return { synced: false, reason: "SUPABASE_SERVICE_ROLE_KEY não configurada." };
  }

  const mpId = String(mpData && mpData.id || "").replace(/\D/g, "");
  if (!mpId) return { synced: false, reason: "paymentId ausente." };

  // Trava atômica: só um processo consegue mudar de "pendente" para "pago"
  let wonRows = await supabaseRequest(
    `/pedidos?mp_payment_id=eq.${encodeURIComponent(mpId)}&status=eq.pendente`,
    {
      method: "PATCH",
      body: { status: "pago" },
      useServiceKey: true,
      extraHeaders: { "Prefer": "return=representation" }
    }
  );

  let orderRow = Array.isArray(wonRows) && wonRows.length > 0 ? wonRows[0] : null;

  if (!orderRow) {
    const existingRows = await supabaseRequest(
      `/pedidos?mp_payment_id=eq.${encodeURIComponent(mpId)}&select=id,status&limit=1`,
      { useServiceKey: true }
    );
    if (Array.isArray(existingRows) && existingRows.length > 0) {
      return { synced: true, alreadyProcessed: true, status: existingRows[0].status };
    }

    // Fallback: se o pedido não existia ainda (ex: criado antes dessa atualização), cria já como pago
    const meta = mpData.metadata || {};
    const items = safeJsonParse(meta.items_json, []);
    const addr = safeJsonParse(meta.address_json, {});
    const shipCost = Number(meta.shipping_cost || 0);
    const total = Number(mpData.transaction_amount || 0);
    const inserted = await supabaseRequest("/pedidos?on_conflict=mp_payment_id", {
      method: "POST",
      body: {
        mp_payment_id: mpId,
        cliente_nome: String(meta.customer_name || "").trim(),
        cliente_email: String((mpData.payer && mpData.payer.email) || "").trim().toLowerCase(),
        cliente_telefone: String(meta.customer_phone || "").replace(/\D/g, ""),
        itens: Array.isArray(items) ? items : [],
        subtotal: Math.max(0, Number((total - shipCost).toFixed(2))),
        frete: shipCost,
        total,
        status: "pago",
        endereco: {
          ...addr,
          orderCode: meta.order_code || mpData.external_reference || "",
          shippingName: meta.shipping_name || "",
          paymentMethod: mpData.payment_method_id || ""
        }
      },
      useServiceKey: true,
      extraHeaders: { "Prefer": "resolution=ignore-duplicates,return=representation" }
    });
    if (!Array.isArray(inserted) || inserted.length === 0) {
      return { synced: true, alreadyProcessed: true };
    }
    orderRow = inserted[0];
  }

  // 1. Baixa automática no estoque (sequencial para evitar sobrescrita no mesmo produto)
  const stockResults = [];
  const items = Array.isArray(orderRow.itens) ? orderRow.itens : [];
  for (const item of items) {
    try {
      const r = await decrementProductStock(item);
      stockResults.push(r);
    } catch (err) {
      stockResults.push({ updated: false, sku: item.sku || "", error: err.message });
    }
  }

  // 2. Lançamento automático no Financeiro (evita duplicar se já existir)
  let financeCreated = false;
  try {
    const existingFin = await supabaseRequest(
      `/financeiro?pedido_id=eq.${encodeURIComponent(orderRow.id)}&select=id&limit=1`,
      { useServiceKey: true }
    );
    if (!Array.isArray(existingFin) || existingFin.length === 0) {
      const orderCode = (orderRow.endereco && orderRow.endereco.orderCode)
        || mpData.external_reference
        || `#${mpId}`;
      await supabaseRequest("/financeiro", {
        method: "POST",
        body: {
          tipo: "entrada",
          descricao: `Venda online ${orderCode} — ${orderRow.cliente_nome || "Cliente"}`,
          categoria: "Vendas Online",
          valor: Number(orderRow.total || mpData.transaction_amount || 0),
          pedido_id: orderRow.id,
          data: getBrazilDateISO()
        },
        useServiceKey: true
      });
      financeCreated = true;
    }
  } catch (err) {
    console.warn("Falha ao lançar entrada no financeiro:", err.message);
  }

  return { synced: true, orderId: orderRow.id, stockResults, financeCreated };
}

function calculatePackage(hydratedItems) {
  const totalQty = hydratedItems.reduce((acc, i) => acc + i.qty, 0);
  const totalGrams = hydratedItems.reduce((acc, i) => acc + (i.weightGrams * i.qty), 0);
  const weightKg = Number(Math.max(0.3, totalGrams / 1000).toFixed(2));
  const height = Math.min(40, Math.max(4, 2 + totalQty * 2));
  const width = 24;
  const length = 32;
  return { weight: weightKg, height, width, length };
}

function computeTotals(hydratedItems, couponCode, paymentMethod, shippingCost) {
  const subtotal = Number(hydratedItems.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2));
  const normalizedCoupon = String(couponCode || "").trim().toUpperCase();
  const couponApplied = normalizedCoupon === STORE_RULES.couponCode ? STORE_RULES.couponCode : "";
  const couponDiscount = couponApplied
    ? Number((subtotal * STORE_RULES.couponDiscountRate).toFixed(2))
    : 0;
  const afterCoupon = Number(Math.max(0, subtotal - couponDiscount).toFixed(2));
  const pixDiscount = paymentMethod === "pix"
    ? Number((afterCoupon * STORE_RULES.pixDiscountRate).toFixed(2))
    : 0;
  const ship = Number(Math.max(0, Number(shippingCost) || 0).toFixed(2));
  const total = Number(Math.max(0.01, afterCoupon - pixDiscount + ship).toFixed(2));
  return {
    subtotal,
    couponApplied,
    couponDiscount,
    pixDiscount,
    shippingCost: ship,
    total
  };
}

function getMelhorEnvioBaseUrl() {
  return process.env.MELHOR_ENVIO_SANDBOX === "true"
    ? "https://sandbox.melhorenvio.com.br"
    : "https://melhorenvio.com.br";
}

function getMelhorEnvioHeaders(token) {
  return {
    "Authorization": `Bearer ${token}`,
    "User-Agent": process.env.MELHOR_ENVIO_USER_AGENT || "CK Collection (contato@ckcollection.com.br)",
    "Accept": "application/json",
    "Content-Type": "application/json"
  };
}

async function quoteMelhorEnvio({ destinationCep, hydratedItems, subtotal }) {
  const token = process.env.MELHOR_ENVIO_TOKEN;
  const originCep = STORE_RULES.originCep || "89182000";
  const pkg = calculatePackage(hydratedItems);
  const freeEligible = subtotal >= STORE_RULES.freeShippingThreshold;

  if (!token) {
    const pfx = parseInt(destinationCep.slice(0, 2), 10);
    let zone = 2;
    if (pfx >= 88 && pfx <= 89) zone = 1;
    else if ((pfx >= 80 && pfx <= 87) || (pfx >= 90 && pfx <= 99)) zone = 1.5;
    else if (pfx >= 1 && pfx <= 39) zone = 2;
    else if (pfx >= 70 && pfx <= 79) zone = 2.6;
    else zone = 3.2;

    const wf = Math.max(0, pkg.weight - 0.5) * 8.5;
    const pacOrig = Number((16.90 + zone * 7.5 + wf).toFixed(2));
    const jadOrig = Number((18.50 + zone * 6.8 + wf * 0.9).toFixed(2));
    const sedOrig = Number((24.90 + zone * 13.5 + wf * 1.4).toFixed(2));

    return {
      source: "fallback_unconfigured",
      warning: "MELHOR_ENVIO_TOKEN ainda não configurado no Netlify. Exibindo estimativa temporária.",
      originCep,
      package: pkg,
      options: [
        {
          id: "me-1",
          serviceId: 1,
          name: "PAC",
          company: "Correios",
          days: zone <= 1.5 ? 5 : zone <= 2 ? 8 : 12,
          daysLabel: (zone <= 1.5 ? "4 a 6" : zone <= 2 ? "6 a 9" : "8 a 14") + " dias úteis",
          originalPrice: pacOrig,
          cost: freeEligible ? 0 : pacOrig,
          free: freeEligible
        },
        {
          id: "me-3",
          serviceId: 3,
          name: ".Package",
          company: "Jadlog",
          days: zone <= 1.5 ? 4 : zone <= 2 ? 7 : 10,
          daysLabel: (zone <= 1.5 ? "3 a 5" : zone <= 2 ? "5 a 8" : "7 a 12") + " dias úteis",
          originalPrice: jadOrig,
          cost: jadOrig,
          free: false
        },
        {
          id: "me-2",
          serviceId: 2,
          name: "SEDEX",
          company: "Correios",
          days: zone <= 1.5 ? 2 : zone <= 2 ? 4 : 6,
          daysLabel: (zone <= 1.5 ? "1 a 3" : zone <= 2 ? "2 a 5" : "4 a 7") + " dias úteis",
          originalPrice: sedOrig,
          cost: sedOrig,
          free: false
        }
      ]
    };
  }

  const url = `${getMelhorEnvioBaseUrl()}/api/v2/me/shipment/calculate`;
  const payload = {
    from: { postal_code: originCep },
    to: { postal_code: destinationCep },
    package: pkg,
    options: {
      insurance_value: Number(subtotal.toFixed(2)),
      receipt: false,
      own_hand: false
    }
  };

  const res = await fetch(url, {
    method: "POST",
    headers: getMelhorEnvioHeaders(token),
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Erro ao consultar Melhor Envio (HTTP ${res.status}): ${errText.slice(0, 180)}`);
  }

  const data = await res.json();
  const list = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
  const valid = list
    .filter(opt => !opt.error && Number(opt.custom_price || opt.price) > 0)
    .map(opt => {
      const serviceId = Number(opt.id);
      const originalPrice = Number(Number(opt.custom_price || opt.price).toFixed(2));
      const days = Number(opt.custom_delivery_time || opt.delivery_time || 7);
      const range = opt.custom_delivery_range || opt.delivery_range || {};
      const minDays = Number(range.min || Math.max(1, days - 1));
      const maxDays = Number(range.max || days);
      const company = (opt.company && opt.company.name) ? opt.company.name : "Melhor Envio";
      return {
        id: `me-${serviceId}`,
        serviceId,
        name: opt.name || `Serviço ${serviceId}`,
        company,
        days,
        daysLabel: minDays === maxDays ? `${maxDays} dias úteis` : `${minDays} a ${maxDays} dias úteis`,
        originalPrice,
        cost: originalPrice,
        free: false
      };
    })
    .sort((a, b) => a.originalPrice - b.originalPrice);

  if (valid.length === 0) {
    throw new Error("Nenhuma opção de entrega disponível no Melhor Envio para este CEP.");
  }

  if (freeEligible) {
    const eco = valid.find(o => o.serviceId === 1) || valid.find(o => o.serviceId === 17) || valid[0];
    if (eco) {
      eco.cost = 0;
      eco.free = true;
    }
  }

  return {
    source: "melhor_envio",
    originCep,
    package: pkg,
    options: valid
  };
}

module.exports = {
  STORE_RULES,
  PRODUCT_MAP,
  corsHeaders,
  jsonResponse,
  validateAndHydrateItems,
  validateAndHydrateItemsAsync,
  saveOrderInSupabase,
  finalizePaidOrderInSupabase,
  calculatePackage,
  computeTotals,
  getMelhorEnvioBaseUrl,
  getMelhorEnvioHeaders,
  quoteMelhorEnvio
};
