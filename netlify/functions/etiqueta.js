const { STORE_RULES, jsonResponse, getMelhorEnvioBaseUrl, getMelhorEnvioHeaders } = require("./_catalog");

async function createMelhorEnvioDraftFromPayment(paymentData) {
  const meToken = process.env.MELHOR_ENVIO_TOKEN;
  if (!meToken) {
    return { created: false, reason: "MELHOR_ENVIO_TOKEN não configurado." };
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

  const senderDoc = String(process.env.SENDER_DOCUMENT || "").replace(/\D/g, "");
  const customerDoc = String(meta.customer_cpf || "").replace(/\D/g, "");
  const orderCode = String(meta.order_code || paymentData.external_reference || paymentData.id);
  const itemsTotal = items.reduce((s, it) => s + Number(it.unitPrice || 0) * Number(it.qty || 1), 0);

  const fromObj = {
    name: process.env.SENDER_NAME || STORE_RULES.storeName,
    phone: String(process.env.SENDER_PHONE || "47989166829").replace(/\D/g, ""),
    email: process.env.SENDER_EMAIL || "contato@ckcollection.com.br",
    address: process.env.SENDER_ADDRESS,
    complement: process.env.SENDER_COMPLEMENT || "",
    number: process.env.SENDER_NUMBER || "S/N",
    district: process.env.SENDER_DISTRICT || "Centro",
    city: process.env.SENDER_CITY,
    state_abbr: String(process.env.SENDER_STATE || "SC").slice(0, 2).toUpperCase(),
    country_id: "BR",
    postal_code: STORE_RULES.originCep || "89182000"
  };
  if (senderDoc.length === 11) fromObj.document = senderDoc;
  else if (senderDoc.length === 14) fromObj.company_document = senderDoc;

  const toObj = {
    name: meta.customer_name || "Cliente CK Collection",
    phone: String(meta.customer_phone || "").replace(/\D/g, ""),
    email: (paymentData.payer && paymentData.payer.email) ? paymentData.payer.email : "",
    document: customerDoc,
    address: address.street || "",
    complement: address.complement || "",
    number: address.number || "S/N",
    district: address.district || "",
    city: address.city || "",
    state_abbr: String(address.state || "").slice(0, 2).toUpperCase(),
    country_id: "BR",
    postal_code: toCep
  };

  const payload = {
    service: serviceId,
    from: fromObj,
    to: toObj,
    products: items.map(it => ({
      name: `${it.sku} ${it.name}${it.color ? " " + it.color : ""}${it.size ? " Tam " + it.size : ""}`.slice(0, 60),
      quantity: Number(it.qty || 1),
      unitary_value: Number(it.unitPrice || 10)
    })),
    volumes: [
      {
        height: Number(pkg.height || 6),
        width: Number(pkg.width || 24),
        length: Number(pkg.length || 32),
        weight: Number(pkg.weight || 0.4)
      }
    ],
    options: {
      insurance_value: Number(Math.max(1, itemsTotal).toFixed(2)),
      receipt: false,
      own_hand: false,
      reverse: false,
      non_commercial: true,
      tags: [{ tag: orderCode }]
    }
  };

  const res = await fetch(`${getMelhorEnvioBaseUrl()}/api/v2/me/cart`, {
    method: "POST",
    headers: getMelhorEnvioHeaders(meToken),
    body: JSON.stringify(payload)
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { created: false, reason: data.message || `Melhor Envio HTTP ${res.status}` };
  }

  return {
    created: true,
    melhorEnvioId: data.id || null,
    protocol: data.protocol || null
  };
}

exports.createMelhorEnvioDraftFromPayment = createMelhorEnvioDraftFromPayment;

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

    const result = await createMelhorEnvioDraftFromPayment(payment);
    return jsonResponse(200, result);
  } catch (err) {
    return jsonResponse(500, { created: false, reason: err.message || "Falha ao criar rascunho no Melhor Envio." });
  }
};
