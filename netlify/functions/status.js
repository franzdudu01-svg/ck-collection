const { jsonResponse, finalizePaidOrderInSupabase } = require("./_catalog");

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") return jsonResponse(200, { ok: true });
  if (event.httpMethod !== "GET") return jsonResponse(405, { error: "Método não permitido." });

  try {
    const mpToken = process.env.MP_ACCESS_TOKEN;
    if (!mpToken) {
      return jsonResponse(503, { error: "MP_ACCESS_TOKEN não configurado." });
    }
    const id = String((event.queryStringParameters && event.queryStringParameters.id) || "").replace(/\D/g, "");
    if (!id) return jsonResponse(400, { error: "Informe o ID do pagamento." });

    const res = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, {
      headers: { "Authorization": `Bearer ${mpToken}` }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return jsonResponse(400, { error: data.message || "Pagamento não encontrado." });
    }

    const approved = data.status === "approved";
    let supabaseSync = null;
    if (approved) {
      try {
        supabaseSync = await finalizePaidOrderInSupabase(data);
      } catch (e) {
        supabaseSync = { synced: false, error: e.message };
      }
    }

    return jsonResponse(200, {
      id: data.id,
      orderCode: data.external_reference || "",
      status: data.status,
      statusDetail: data.status_detail,
      approved,
      supabaseSync
    });
  } catch (err) {
    return jsonResponse(500, { error: err.message || "Falha ao consultar status." });
  }
};
