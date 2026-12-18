const { STORE_RULES, jsonResponse, getSuperfreteBaseUrl } = require("./_catalog");

async function createSuperfreteDraftFromPayment(paymentData) {
  const sfToken = process.env.SUPERFRETE_TOKEN;
  if (!sfToken) {
    return { created: false, reason: "SUPERFRETE_TOKEN não configurado." };
  }
  if (!process.env.SENDER_ADDRESS || !process.env.SENDER_CITY || !process.env.SENDER_STATE) {
    return { created: false, reason: "Endereço do remetente (SENDER_ADDRESS/CITY/STATE) ainda não configurado no Netlify." };
  }

  const meta = paymentData.metadata || {};
  let address = {};
  let items = [];
  let pkg = { height: 6, width: 24, length: 32, weight: 0.4 };
  try { address = JSON.parse(meta.address_json || "{}"); } catch (e) {}
  try { items = JSON.parse(meta.items_json || "[]"); } catch (e) {}
  try { pkg = JSON.parse(meta.package_json || "{}"); } catch (e) {}

  const serviceId = Number(meta.shipping_service_id || 1);
  const toCep = String(address.cep || "").replace(/\D/g, "");
  if (toCep.length !== 8) {
    return { created: false, reason: "CEP do destinatário ausente no pedido." };
  }

  const payload = {
    from: {
      name: process.env.SENDER_NAME || STORE_RULES.storeName,
      address: process.env.SENDER_ADDRESS,
      number: process.env.SENDER_NUMBER || "S/N",
      complement: process.env.SENDER_COMPLEMENT || "",
      district: process.env.SENDER_DISTRICT || "Centro",
      city: process.env.SENDER_CITY,
      state_abbr: process.env.SENDER_STATE,
      postal_code: STORE_RULES.originCep || "89182000"
    },
    to: {
      name: meta.customer_name || "Cliente CK Collection",
      address: address.street || "",
      number: address.number || "S/N",
      complement: address.complement || "",
      district: address.district || "",
      city: address.city || "",
      state_abbr: address.state || "",
      postal_code: toCep
    },
    service: serviceId,
    products: items.map(it => ({
      name: `${it.sku} ${it.name}${it.color ? " " + it.color : ""}${it.size ? " Tam " + it.size : ""}`.slice(0, 60),
      quantity: Number(it.qty || 1),
      unitary_value: Number(it.unitPrice || 10)
    })),
    volumes: {
      height: Number(pkg.height || 6),
      width: Number(pkg.width || 24),
      length: Number(pkg.length || 32),
      weight: Number(pkg.weight || 0.4)
    },
    options: {
      insurance_value: 0,
      receipt: false,
      own_hand: false,
      non_commercial: true
    },
    tag: String(meta.order_code || paymentData.external_reference || paymentData.id)
  };

  const res = await fetch(`${getSuperfreteBaseUrl()}/api/v0/cart`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${sfToken}`,
      "User-Agent": process.env.SUPERFRETE_USER_AGENT || "CK Collection (contato@ckcollection.com.br)",
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { created: false, reason: data.message || `SuperFrete HTTP ${res.status}` };
  }

  return {
    created: true,
    superfreteId: data.id || null,
    protocol: data.protocol || null
  };
}

exports.createSuperfreteDraftFromPayment = createSuperfreteDraftFromPayment;

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") return jsonResponse(200, { ok: true });
  if (event.httpMethod !== "POST") return jsonResponse(405, { error: "Método não permitido." });

  try {
    const mpToken = process.env.MP_ACCESS_TOKEN;
    if (!mpToken) {
      return jsonResponse(200, { created: false, reason: "MP_ACCESS_TOKEN não configurado." });
    }
    const body = JSON.parse(event.body || "{}");
    const paymentId = String(body.paymentId || "").replace(/\D/g, "");
    if (!paymentId) return jsonResponse(400, { error: "paymentId obrigatório." });

    const mpRes = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      headers: { "Authorization": `Bearer ${mpToken}` }
    });
    if (!mpRes.ok) {
      return jsonResponse(400, { created: false, reason: "Pagamento não encontrado no Mercado Pago." });
    }
    const payment = await mpRes.json();
    if (payment.status !== "approved") {
      return jsonResponse(400, { created: false, reason: `Pagamento ainda não aprovado (${payment.status}).` });
    }

    const result = await createSuperfreteDraftFromPayment(payment);
    return jsonResponse(200, result);
  } catch (err) {
    return jsonResponse(500, { created: false, reason: err.message || "Falha ao criar rascunho da etiqueta." });
  }
};
