const crypto = require("crypto");
const {
  STORE_RULES,
  jsonResponse,
  validateAndHydrateItemsAsync,
  saveOrderInSupabase,
  finalizePaidOrderInSupabase,
  calculatePackage,
  computeTotals,
  quoteMelhorEnvio
} = require("./_catalog");
const { createMelhorEnvioDraftFromPayment } = require("./etiqueta");

const STATUS_DETAIL_PT = {
  accredited: "Pagamento aprovado com sucesso!",
  pending_contingency: "Estamos processando seu pagamento. Em até 2 dias úteis confirmaremos por e-mail.",
  pending_review_manual: "Pagamento em análise de segurança pelo Mercado Pago.",
  cc_rejected_bad_filled_card_number: "Verifique o número do cartão.",
  cc_rejected_bad_filled_date: "Verifique a data de validade do cartão.",
  cc_rejected_bad_filled_other: "Revise os dados do cartão informados.",
  cc_rejected_bad_filled_security_code: "Verifique o código de segurança (CVV).",
  cc_rejected_blacklist: "Não foi possível processar este pagamento com este cartão.",
  cc_rejected_call_for_authorize: "Autorize o pagamento junto ao banco emissor do cartão.",
  cc_rejected_card_disabled: "Ligue para o banco para ativar seu cartão.",
  cc_rejected_duplicated_payment: "Você já realizou um pagamento recente com este mesmo valor.",
  cc_rejected_high_risk: "Pagamento recusado por segurança. Tente via Pix ou outro cartão.",
  cc_rejected_insufficient_amount: "Saldo ou limite insuficiente no cartão.",
  cc_rejected_invalid_installments: "Este cartão não aceita a quantidade de parcelas escolhida.",
  cc_rejected_max_attempts: "Limite de tentativas excedido. Tente outro cartão ou pague via Pix.",
  cc_rejected_other_reason: "Cartão recusado pelo banco emissor. Tente outro cartão ou pague via Pix."
};

function makeOrderCode() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `CK-${y}${m}${d}-${rand}`;
}

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") return jsonResponse(200, { ok: true });
  if (event.httpMethod !== "POST") return jsonResponse(405, { error: "Método não permitido." });

  try {
    const mpToken = process.env.MP_ACCESS_TOKEN;
    if (!mpToken) {
      return jsonResponse(503, {
        error: "Checkout ainda não ativado: configure MP_ACCESS_TOKEN e MP_PUBLIC_KEY nas variáveis de ambiente do Netlify."
      });
    }

    const body = JSON.parse(event.body || "{}");
    const method = body.method === "card" ? "card" : "pix";
    const hydratedItems = await validateAndHydrateItemsAsync(body.items);
    const pkg = calculatePackage(hydratedItems);
    const rawSubtotal = hydratedItems.reduce((sum, i) => sum + i.lineTotal, 0);

    const customer = body.customer || {};
    const address = body.address || {};
    const fullName = String(customer.name || "").trim();
    const email = String(customer.email || "").trim().toLowerCase();
    const phone = String(customer.phone || "").replace(/\D/g, "");
    const cpf = String(customer.cpf || "").replace(/\D/g, "");
    const destCep = String(address.cep || "").replace(/\D/g, "");

    if (!fullName || fullName.length < 3) return jsonResponse(400, { error: "Informe seu nome completo." });
    if (!email || !email.includes("@")) return jsonResponse(400, { error: "Informe um e-mail válido." });
    if (cpf.length !== 11) return jsonResponse(400, { error: "Informe um CPF válido (11 dígitos)." });
    if (destCep.length !== 8 || !address.street || !address.number || !address.city || !address.state) {
      return jsonResponse(400, { error: "Preencha o endereço completo de entrega." });
    }

    const reqShip = body.shipping || {};
    const quote = await quoteMelhorEnvio({
      destinationCep: destCep,
      hydratedItems,
      subtotal: rawSubtotal
    });
    const matchedShip =
      quote.options.find(o => Number(o.serviceId) === Number(reqShip.serviceId)) ||
      quote.options.find(o => o.id === reqShip.id) ||
      quote.options[0];

    if (!matchedShip) {
      return jsonResponse(400, { error: "Selecione uma opção de frete válida." });
    }

    const totals = computeTotals(hydratedItems, body.coupon, method, matchedShip.cost);
    const orderCode = makeOrderCode();
    const nameParts = fullName.split(/\s+/);
    const firstName = nameParts[0] || "Cliente";
    const lastName = nameParts.slice(1).join(" ") || "CK";

    const itemsSummary = hydratedItems
      .map(i => `${i.qty}x ${i.sku} ${i.name}${i.color ? " (" + i.color + ")" : ""}${i.size ? " Tam " + i.size : ""}`)
      .join(" | ")
      .slice(0, 480);

    const mpPayload = {
      transaction_amount: totals.total,
      description: `Pedido ${orderCode} — CK Collection (${hydratedItems.length} ${hydratedItems.length === 1 ? "item" : "itens"})`,
      external_reference: orderCode,
      statement_descriptor: "CK COLLECTION",
      payer: {
        email,
        first_name: firstName,
        last_name: lastName,
        identification: {
          type: "CPF",
          number: cpf
        },
        address: {
          zip_code: destCep,
          street_name: String(address.street || "").slice(0, 120),
          street_number: String(address.number || "S/N").slice(0, 20),
          neighborhood: String(address.district || "").slice(0, 80),
          city: String(address.city || "").slice(0, 80),
          federal_unit: String(address.state || "").slice(0, 2).toUpperCase()
        }
      },
      additional_info: {
        items: hydratedItems.map(i => ({
          id: i.sku,
          title: `${i.name}${i.color ? " - " + i.color : ""}${i.size ? " (Tam " + i.size + ")" : ""}`.slice(0, 120),
          quantity: i.qty,
          unit_price: i.unitPrice
        })),
        payer: {
          first_name: firstName,
          last_name: lastName,
          phone: phone.length >= 10 ? { area_code: phone.slice(0, 2), number: phone.slice(2) } : undefined
        },
        shipments: {
          receiver_address: {
            zip_code: destCep,
            street_name: String(address.street || "").slice(0, 120),
            street_number: String(address.number || "S/N").slice(0, 20),
            city_name: String(address.city || "").slice(0, 80),
            state_name: String(address.state || "").slice(0, 2).toUpperCase()
          }
        }
      },
      metadata: {
        order_code: orderCode,
        customer_name: fullName,
        customer_phone: phone,
        customer_cpf: cpf,
        items_summary: itemsSummary,
        items_json: JSON.stringify(hydratedItems.map(i => ({
          sku: i.sku, name: i.name, qty: i.qty, unitPrice: i.unitPrice, size: i.size, color: i.color
        }))),
        address_json: JSON.stringify({
          cep: destCep,
          street: address.street,
          number: address.number,
          complement: address.complement || "",
          district: address.district || "",
          city: address.city,
          state: String(address.state || "").toUpperCase()
        }),
        package_json: JSON.stringify(pkg),
        shipping_service_id: matchedShip.serviceId,
        shipping_name: `${matchedShip.company} ${matchedShip.name}`.trim(),
        shipping_cost: matchedShip.cost,
        coupon_applied: totals.couponApplied || ""
      }
    };

    if (method === "pix") {
      mpPayload.payment_method_id = "pix";
      mpPayload.date_of_expiration = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    } else {
      const cardData = body.cardData || {};
      if (!cardData.token || !cardData.payment_method_id) {
        return jsonResponse(400, { error: "Token do cartão inválido. Preencha os dados do cartão novamente." });
      }
      const installments = Math.max(1, Math.min(STORE_RULES.installmentsMax, parseInt(cardData.installments, 10) || 1));
      mpPayload.token = cardData.token;
      mpPayload.payment_method_id = cardData.payment_method_id;
      mpPayload.installments = installments;
      if (cardData.issuer_id) mpPayload.issuer_id = Number(cardData.issuer_id);
      if (cardData.payer && cardData.payer.identification && cardData.payer.identification.number) {
        mpPayload.payer.identification = {
          type: cardData.payer.identification.type || "CPF",
          number: String(cardData.payer.identification.number).replace(/\D/g, "")
        };
      }
    }

    const idempotencyKey = crypto.randomUUID ? crypto.randomUUID() : `${orderCode}-${Date.now()}`;
    const mpRes = await fetch("https://api.mercadopago.com/v1/payments", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${mpToken}`,
        "Content-Type": "application/json",
        "X-Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify(mpPayload)
    });

    const mpData = await mpRes.json().catch(() => ({}));
    if (!mpRes.ok) {
      const causeMsg = Array.isArray(mpData.cause) && mpData.cause[0] ? mpData.cause[0].description : "";
      return jsonResponse(400, {
        error: causeMsg || mpData.message || "Mercado Pago não pôde processar o pagamento.",
        details: mpData
      });
    }

    // Registra o pedido no Supabase (pendente para Pix/análise; aprovado é baixado logo abaixo)
    if (method === "pix" || mpData.status === "approved" || mpData.status === "in_process" || mpData.status === "pending") {
      try {
        await saveOrderInSupabase({
          mpData,
          orderCode,
          customer: { name: fullName, email, phone },
          address: {
            cep: destCep,
            street: address.street,
            number: address.number,
            complement: address.complement || "",
            district: address.district || "",
            city: address.city,
            state: address.state
          },
          hydratedItems,
          totals,
          matchedShip,
          method
        });
      } catch (e) {
        console.warn("Falha ao registrar pedido no Supabase:", e.message);
      }
    }

    if (method === "pix") {
      const tx = (mpData.point_of_interaction && mpData.point_of_interaction.transaction_data) || {};
      return jsonResponse(200, {
        orderCode,
        paymentId: mpData.id,
        status: mpData.status,
        statusDetail: mpData.status_detail,
        qrCode: tx.qr_code || "",
        qrCodeBase64: tx.qr_code_base64 || "",
        ticketUrl: tx.ticket_url || "",
        expiresAt: mpData.date_of_expiration || "",
        totals,
        shipping: matchedShip
      });
    }

    let label = null;
    if (mpData.status === "approved") {
      try {
        await finalizePaidOrderInSupabase(mpData);
      } catch (e) {
        console.warn("Falha ao dar baixa no Supabase:", e.message);
      }
      try {
        label = await createMelhorEnvioDraftFromPayment(mpData);
      } catch (e) {
        label = { created: false, reason: e.message };
      }
    }

    return jsonResponse(200, {
      orderCode,
      paymentId: mpData.id,
      status: mpData.status,
      statusDetail: mpData.status_detail,
      message: STATUS_DETAIL_PT[mpData.status_detail] || (mpData.status === "approved" ? "Pagamento aprovado!" : "Pagamento não autorizado."),
      totals,
      shipping: matchedShip,
      label
    });
  } catch (err) {
    return jsonResponse(500, { error: err.message || "Erro interno ao iniciar pagamento." });
  }
};
