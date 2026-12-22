const { jsonResponse, validateAndHydrateItemsAsync, quoteMelhorEnvio } = require("./_catalog");

async function lookupViaCep(cep) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data || data.erro) return null;
    return {
      street: data.logradouro || "",
      district: data.bairro || "",
      city: data.localidade || "",
      state: data.uf || ""
    };
  } catch (e) {
    return null;
  }
}

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") return jsonResponse(200, { ok: true });
  if (event.httpMethod !== "POST") return jsonResponse(405, { error: "Método não permitido." });

  try {
    const body = JSON.parse(event.body || "{}");
    const destinationCep = String(body.cep || "").replace(/\D/g, "");
    if (destinationCep.length !== 8) {
      return jsonResponse(400, { error: "Informe um CEP válido com 8 dígitos." });
    }

    const hydratedItems = await validateAndHydrateItemsAsync(body.items);
    const subtotal = hydratedItems.reduce((sum, i) => sum + i.lineTotal, 0);

    const [quote, addressInfo] = await Promise.all([
      quoteMelhorEnvio({ destinationCep, hydratedItems, subtotal }),
      lookupViaCep(destinationCep)
    ]);

    return jsonResponse(200, {
      ...quote,
      destinationCep,
      address: addressInfo
    });
  } catch (err) {
    return jsonResponse(400, { error: err.message || "Não foi possível calcular o frete no Melhor Envio." });
  }
};
