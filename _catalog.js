// Base oficial do servidor — garante integridade de preços, pesos e estoque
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
    if (prod.stockBySize && size && prod.stockBySize[size] !== undefined) {
      if (qty > prod.stockBySize[size]) {
        throw new Error(`Estoque insuficiente para ${prod.name} (Tam ${size}): máximo ${prod.stockBySize[size]} un.`);
      }
    }
    hydrated.push({
      id: prod.id,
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

function calculatePackage(hydratedItems) {
  const totalQty = hydratedItems.reduce((acc, i) => acc + i.qty, 0);
  const totalGrams = hydratedItems.reduce((acc, i) => acc + (i.weightGrams * i.qty), 0);
  const weightKg = Number(Math.max(0.3, totalGrams / 1000).toFixed(2));
  // Caixa/envelope padrão de moda dobrada (limites aceitos pelos Correios e SuperFrete)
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

function getSuperfreteBaseUrl() {
  return process.env.SUPERFRETE_SANDBOX === "true"
    ? "https://sandbox.superfrete.com"
    : "https://api.superfrete.com";
}

async function quoteSuperfrete({ destinationCep, hydratedItems, subtotal }) {
  const token = process.env.SUPERFRETE_TOKEN;
  const originCep = STORE_RULES.originCep || "89182000";
  const pkg = calculatePackage(hydratedItems);
  const freeEligible = subtotal >= STORE_RULES.freeShippingThreshold;

  if (!token) {
    // Fallback claro quando o token ainda não foi configurado no Netlify (para testes visuais)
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
      warning: "SUPERFRETE_TOKEN ainda não configurado no Netlify. Exibindo estimativa temporária.",
      originCep,
      package: pkg,
      options: [
        {
          id: "sf-1",
          serviceId: 1,
          name: "PAC (Correios)",
          company: "Correios",
          days: zone <= 1.5 ? 5 : zone <= 2 ? 8 : 12,
          daysLabel: (zone <= 1.5 ? "4 a 6" : zone <= 2 ? "6 a 9" : "8 a 14") + " dias úteis",
          originalPrice: pacOrig,
          cost: freeEligible ? 0 : pacOrig,
          free: freeEligible
        },
        {
          id: "sf-3",
          serviceId: 3,
          name: "Jadlog .Package",
          company: "Jadlog",
          days: zone <= 1.5 ? 4 : zone <= 2 ? 7 : 10,
          daysLabel: (zone <= 1.5 ? "3 a 5" : zone <= 2 ? "5 a 8" : "7 a 12") + " dias úteis",
          originalPrice: jadOrig,
          cost: jadOrig,
          free: false
        },
        {
          id: "sf-2",
          serviceId: 2,
          name: "SEDEX (Correios)",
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

  const url = `${getSuperfreteBaseUrl()}/api/v0/calculator`;
  const payload = {
    from: { postal_code: originCep },
    to: { postal_code: destinationCep },
    services: "1,2,17,3",
    options: {
      own_hand: false,
      receipt: false,
      insurance_value: Number(subtotal.toFixed(2)),
      use_insurance_value: false
    },
    package: pkg
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${token}`,
      "User-Agent": process.env.SUPERFRETE_USER_AGENT || "CK Collection (contato@ckcollection.com.br)",
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Erro ao consultar SuperFrete (HTTP ${res.status}): ${errText.slice(0, 180)}`);
  }

  const data = await res.json();
  const list = Array.isArray(data) ? data : (Array.isArray(data.data) ? data.data : []);
  const valid = list
    .filter(opt => !opt.error && Number(opt.price) > 0)
    .map(opt => {
      const serviceId = Number(opt.id);
      const originalPrice = Number(Number(opt.price).toFixed(2));
      const days = Number(opt.delivery_time || opt.custom_delivery_time || 7);
      const minDays = opt.delivery_range && opt.delivery_range.min ? opt.delivery_range.min : Math.max(1, days - 1);
      const maxDays = opt.delivery_range && opt.delivery_range.max ? opt.delivery_range.max : days;
      return {
        id: `sf-${serviceId}`,
        serviceId,
        name: opt.name || `Serviço ${serviceId}`,
        company: (opt.company && opt.company.name) ? opt.company.name : "SuperFrete",
        days,
        daysLabel: minDays === maxDays ? `${maxDays} dias úteis` : `${minDays} a ${maxDays} dias úteis`,
        originalPrice,
        cost: originalPrice,
        free: false
      };
    })
    .sort((a, b) => a.originalPrice - b.originalPrice);

  if (valid.length === 0) {
    throw new Error("Nenhuma opção de entrega disponível no SuperFrete para este CEP.");
  }

  // Aplica Frete Grátis na opção econômica (PAC=1 ou Mini Envios=17 ou a mais barata) acima de R$ 299
  if (freeEligible) {
    const eco = valid.find(o => o.serviceId === 1) || valid.find(o => o.serviceId === 17) || valid[0];
    if (eco) {
      eco.cost = 0;
      eco.free = true;
    }
  }

  return {
    source: "superfrete",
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
  calculatePackage,
  computeTotals,
  getSuperfreteBaseUrl,
  quoteSuperfrete
};
