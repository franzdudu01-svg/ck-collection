const { STORE_RULES, jsonResponse } = require("./_catalog");

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return jsonResponse(200, { ok: true });
  }
  return jsonResponse(200, {
    storeName: STORE_RULES.storeName,
    originCep: STORE_RULES.originCep,
    freeShippingThreshold: STORE_RULES.freeShippingThreshold,
    couponCode: STORE_RULES.couponCode,
    couponDiscountRate: STORE_RULES.couponDiscountRate,
    pixDiscountRate: STORE_RULES.pixDiscountRate,
    installmentsMax: STORE_RULES.installmentsMax,
    mpPublicKey: process.env.MP_PUBLIC_KEY || "",
    mpEnabled: Boolean(process.env.MP_PUBLIC_KEY && process.env.MP_ACCESS_TOKEN),
    melhorEnvioEnabled: Boolean(process.env.MELHOR_ENVIO_TOKEN),
    melhorEnvioSandbox: process.env.MELHOR_ENVIO_SANDBOX === "true",
    supabaseUrl: process.env.SUPABASE_URL || "",
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
    supabaseEnabled: Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY)
  });
};
