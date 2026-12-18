# CK Collection — Loja Oficial (Netlify + Melhor Envio + Mercado Pago Transparente)

Site completo com as **75 peças** (76 fotos diretas ImgBB), cálculo de frete real via **Melhor Envio** (origem **89182-000**) e pagamento **100% dentro do site** via **Mercado Pago Checkout Transparente** (Pix com QR Code na tela + Cartão de Crédito em até 3x sem juros). O WhatsApp fica apenas para atendimento e dúvidas.

## Como publicar e adicionar as chaves no Netlify

1. Envie todos os arquivos desta pasta para um repositório no **GitHub** (pode ser privado).
2. No **Netlify** (`app.netlify.com`), clique em **Add new site → Import an existing project → GitHub** e selecione o repositório.
3. No painel do site no Netlify, abra **Project configuration (ou Site configuration) → Environment variables → Add a variable → Import from a .env file** e cole suas chaves:
   - `MP_PUBLIC_KEY` (Mercado Pago Public Key `APP_USR-...`)
   - `MP_ACCESS_TOKEN` (Mercado Pago Access Token `APP_USR-...`)
   - `MELHOR_ENVIO_TOKEN` (Token do Melhor Envio `eyJ...`)
   - `MELHOR_ENVIO_SANDBOX=false`
   - `MELHOR_ENVIO_USER_AGENT=CK Collection (contato@ckcollection.com.br)`
   - `ORIGIN_CEP=89182000`
   - *(Para criar o rascunho da etiqueta no carrinho do Melhor Envio após cada venda aprovada:)* `SENDER_NAME`, `SENDER_PHONE`, `SENDER_EMAIL`, `SENDER_DOCUMENT`, `SENDER_ADDRESS`, `SENDER_NUMBER`, `SENDER_DISTRICT`, `SENDER_CITY`, `SENDER_STATE`
4. Vá em **Deploys → Trigger deploy → Deploy site** para ativar as variáveis.
