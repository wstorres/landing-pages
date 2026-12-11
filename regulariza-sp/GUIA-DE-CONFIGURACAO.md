# Guia de Configuração — Template de Landing Page

Este guia foi escrito para quem **nunca programou**. Siga os passos na ordem e, ao final, você terá uma landing page de captura de leads com a sua marca, suas cores, seu WhatsApp e os leads chegando no destino que você escolher.

---

## 1. O que é este projeto e o que dá para mudar sem programar

Este projeto é uma **página única de captura de leads**: o visitante vê uma apresentação forte da sua empresa e preenche um formulário (nome, WhatsApp, situação). Você recebe o contato no destino que escolher (planilha, HubSpot, Trello, WhatsApp etc.).

**Dá para mudar sem programar (tudo em um arquivo só):**
- Nome da empresa, cidade, logo e ícone da aba do navegador
- Cores da página inteira
- Foto de fundo, título, frases que trocam sozinhas, subtítulo e selos
- Textos do formulário, do botão, da mensagem de sucesso e do rodapé
- Número do WhatsApp e mensagem pronta
- Para onde o lead é enviado
- Título e descrição no Google (SEO)
- Rastreamento do Facebook/Instagram (Meta Pixel) e do Google

**Onde ficam essas mudanças:** no arquivo `src/config.ts`. Cada campo tem um comentário em português explicando o que faz. Os demais arquivos são a "máquina" da página — você não precisa abri-los.

---

## 2. O que instalar e como rodar para visualizar

1. **Node.js (versão LTS)**: acesse https://nodejs.org, baixe a versão "LTS" e instale clicando em "avançar, avançar, concluir".
2. **Um editor de texto**: recomendamos o VS Code (https://code.visualstudio.com). É grátis.
3. Abra a pasta do projeto no VS Code e abra o terminal dele (menu `Terminal > New Terminal`).
4. Digite os dois comandos abaixo (um por vez, apertando Enter depois de cada):

```
npm install
npm run dev
```

5. Segure a tecla Ctrl e clique no endereço que aparecer (algo como `http://localhost:5173`). A página abre no navegador e atualiza sozinha a cada mudança que você salvar.

---

## 3. Tabela de todos os campos do `src/config.ts`

Abra o arquivo `src/config.ts`. Cada linha altera uma parte da página:

| Campo | O que é | Exemplo | Onde aparece |
|---|---|---|---|
| `BRAND_NAME` | Nome da empresa | `'Mecharia Imóveis'` | Topo, rodapé |
| `BRAND_CITY` | Cidade/região | `'Campinas'` | Topo, etiqueta do hero (`''` esconde) |
| `LOGO_PATH` | Caminho da sua logo | `'/logo.png'` | Topo (esquerda). `''` usa o ícone padrão |
| `FAVICON_PATH` | Ícone da aba do navegador | `'/favicon.png'` | Aba do navegador |
| `WHATSAPP_NUMBER` | WhatsApp, só números com 55 + DDD | `'5519987654321'` | Todos os botões de WhatsApp |
| `WHATSAPP_MESSAGE_TEMPLATE` | Mensagem pronta do WhatsApp | `'Olá! Me chamo {nome}...'` | Botões de WhatsApp |
| `CONTACT_EMAIL` | E-mail de exibição | `'contato@empresa.com'` | Reservado para exibição (`''` esconde) |
| `CONTACT_PHONE` | Telefone de exibição | `'(19) 3333-2222'` | Reservado para exibição (`''` esconde) |
| `COLORS.primary` | Cor principal | `'#0B1F3A'` | Fundo escuro, textos do card |
| `COLORS.accent` | Cor de destaque | `'#1FB8C9'` | Ícones, etiquetas, links |
| `COLORS.button` | Cor do botão principal | `'#FBBF24'` | Botão do formulário, título linha 2 |
| `COLORS.buttonHover` | Botão com mouse em cima | `'#fcd34d'` | Botão do formulário |
| `COLORS.dark` | Fundo escuro | `'#071527'` | Faixa de confiança e rodapé |
| `HERO_IMAGE` | Foto de fundo | link ou `'/foto.jpg'` | Fundo do hero |
| `HERO_TITLE.line1` / `line2` | Título em duas linhas | `'Emagreça com'` / `'saúde'` | Título grande (linha 2 fica na cor do botão) |
| `HERO_BADGE` | Etiqueta acima do título | `'Empresa · Cidade'` | Hero (`''` esconde) |
| `HERO_SUBTITLE` | Frase fixa | `'Cuidamos de tudo...'` | Abaixo das frases rotativas |
| `ROTATING_PHRASES` | Lista de frases que trocam a cada 3,5s | `[ '...', '...' ]` | Hero, abaixo do título |
| `HERO_SEALS` | Os 3 selos com check | `[ '...', '...' ]` | Abaixo do subtítulo |
| `TRUST_ITEMS` | Os 4 itens da faixa de confiança | `[ '...', '...', '...', '...' ]` | Faixa abaixo do hero |
| `FORM_TITLE` / `FORM_SUBTITLE` | Título e subtítulo do formulário | `'Fale com um especialista'` | Card branco |
| `FORM_BUTTON_TEXT` | Texto do botão de envio | `'Quero regularizar...'` | Botão dourado |
| `SUCCESS_MESSAGE` | Mensagem de sucesso | `{ title, text, whatsappButton }` | Card após enviar |
| `FOOTER_TEXT` | Texto do rodapé | `'Seus dados são tratados...'` | Rodapé |
| `SITUACOES` | Opções da lista suspensa | `[ '...', '...' ]` | Formulário |
| `FORM_SELECT_LABEL` | Pergunta da lista | `'Qual é a sua situação?'` | Formulário |
| `EMAIL_ENABLED` | Mostrar campo de e-mail? | `true` ou `false` | Formulário |
| `REQUIRED_FIELDS` | Campos obrigatórios | `{ nome: true, telefone: true, situacao: true }` | Formulário |
| `SEO.title` / `SEO.description` / `SEO.image` | Aparência no Google e ao compartilhar | texto e link de imagem | Google, WhatsApp, redes sociais |
| `META_PIXEL_ID` | Número do Pixel do Facebook/Instagram | `'1234567890'` ou `''` | Rastreamento |
| `GOOGLE_TAG_ID` | Id do Google Tag (GA4/Ads) | `'G-XXXXXXX'` ou `''` | Rastreamento |
| `LEAD_DESTINATION` | Para onde o lead é enviado | veja a seção 6 | Formulário (ao enviar) |
| `PRIVACY_URL` | Link do aviso de privacidade | `'/privacidade'` | Embaixo do botão |

---

## 4. Como trocar logo, imagem de fundo e cores

**Logo:** copie o arquivo da sua logo (PNG de preferência) para a pasta `public`. No `config.ts`, coloque `LOGO_PATH = '/nome-do-arquivo.png'`.

**Ícone da aba (favicon):** copie sua imagem para a pasta `public` com o nome `favicon.png` (substitui a que já está lá). Pronto — não precisa mexer no config.

**Imagem de fundo:** pode ser um link da internet (como o que já vem configurado) ou um arquivo seu: copie a foto para a pasta `public` e coloque `HERO_IMAGE = '/minha-foto.jpg'`. Dica: use uma foto na horizontal, de boa qualidade.

**Cores:** em `COLORS`, troque os códigos. Para escolher um código, acesse https://coolors.co, escolha a cor e copie o código de 6 caracteres (ex.: `#0B1F3A`). A página inteira se ajusta automaticamente — você não precisa procurar cor em nenhum outro lugar.

---

## 5. Como trocar o número do WhatsApp e a mensagem pronta

No `config.ts`:

1. Pegue seu número no formato internacional, **só números**: `55` (Brasil) + DDD + número. Ex.: celular de São Paulo `(11) 98765-4321` vira `'5511987654321'`.
2. Cole em `WHATSAPP_NUMBER`.
3. Em `WHATSAPP_MESSAGE_TEMPLATE`, escreva a mensagem que a pessoa já vai enviar. Use `{nome}` e `{situacao}` nos lugares onde o formulário deve preencher. Ex.: `'Olá! Me chamo {nome}. Quero um orçamento. Meu interesse: {situacao}.'`

---

## 6. Para onde vão os leads (escolha UMA opção)

No `config.ts`, ache o bloco `LEAD_DESTINATION` e mude o campo `type`. Abaixo, o tutorial de cada opção.

> **Importante sobre segurança:** nunca coloque chaves secretas ou tokens de API (Trello, ClickUp etc.) neste projeto — ele roda no navegador e qualquer pessoa poderia ver. Por isso, para Trello e ClickUp o caminho é usar o Make ou o Zapier como intermediário (veja abaixo).

### Opção A — Google Planilhas (grátis, a mais simples)

Cada lead vira uma linha na sua planilha.

1. Crie uma planilha nova em https://sheets.google.com. Na linha 1, escreva os títulos das colunas: `dataHora`, `nome`, `telefone`, `email`, `situacao`, `paginaOrigem`, `utmSource`, `utmMedium`, `utmCampaign`.
2. Na planilha, clique em **Extensões > Apps Script**.
3. Apague o que estiver lá e cole este código:

```javascript
function doPost(e) {
  var dados = JSON.parse(e.postData.contents);
  var planilha = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  planilha.appendRow([
    dados.dataHora, dados.nome, dados.telefone, dados.email,
    dados.situacao, dados.paginaOrigem,
    dados.utmSource, dados.utmMedium, dados.utmCampaign
  ]);
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Clique no ícone **Implantar > Nova implantação**, no ícone de engrenagem escolha **Aplicativo da Web**, em "Executar como" deixe **Eu**, em "Quem tem acesso" escolha **Qualquer pessoa** e clique em **Implantar**. Autorize quando pedir.
5. Copie o link que aparece (algo como `https://script.google.com/macros/s/.../exec`) e cole em `LEAD_DESTINATION.googleSheetsUrl` no config, com `type: 'googleSheets'`.

### Opção B — HubSpot

O lead entra direto no seu CRM como contato.

1. No HubSpot, crie um formulário (menu **Marketing > Formulários**) com os campos: `firstname`, `phone`, `email`.
2. Pegue os dois códigos: o **portalId** (o número do seu HubSpot, em Configurações > conta, aparece no endereço do site quando você está logado) e o **formGuid** (no formulário, em "Compartilhar > código de incorporação", é o número depois de `formId=`).
3. No config: `type: 'hubspot'`, `hubspotPortalId: '123456'`, `hubspotFormGuid: 'abcdef12-3456-...'`.

### Opção C — Trello (cartão por lead, via Make)

1. Crie uma conta no https://make.com e um cenário novo com o módulo **Webhooks > "Catch a hook"**. Copie a URL do webhook.
2. Adicione o módulo **Trello > "Create a Card"**, escolha sua lista e nos campos do cartão use os dados do webhook (nome, telefone, situação — aparecem na hora de configurar).
3. Ative o cenário, cole a URL copiada em `LEAD_DESTINATION.webhookUrl` no config, com `type: 'webhook'`.

### Opção D — ClickUp (tarefa por lead, via Make ou Zapier)

Igual ao Trello: webhook no Make (ou "Webhooks by Zapier" no Zapier) recebendo o lead e uma ação **ClickUp > "Create Task"** logo depois. Use `type: 'webhook'` com a URL do webhook.

### Opção E — Zapier ou n8n (genérico)

1. No Zapier: crie um Zap com o gatilho **"Webhooks by Zapier > Catch Hook"** e copie a URL. No n8n: use o nó **Webhook** (método POST) e copie a URL de produção.
2. Cole a URL em `LEAD_DESTINATION.webhookUrl`, com `type: 'webhook'`.
3. Depois do webhook, adicione qualquer ação que quiser (planilha, e-mail, CRM…).

### Opção F — Só WhatsApp (sem captura em outro lugar)

Use `type: 'whatsappOnly'`. O formulário valida os dados e leva o visitante direto ao WhatsApp com a mensagem preenchida — nada é enviado para fora.

### O que acontece se o envio falhar

Se a internet cair ou o serviço estiver fora do ar, a página mostra uma mensagem educada e oferece o botão do WhatsApp como alternativa — o visitante não perde o contato.

**Todos os envios incluem automaticamente:** data e hora, endereço da página e as informações de campanha da URL (utm_source, utm_medium, utm_campaign) — útil para saber de onde veio o lead (Instagram, Google etc.).

---

## 7. Como instalar o Meta Pixel e o Google Tag

**Meta Pixel (Facebook/Instagram):** no Gerenciador de Eventos do Facebook, abra seu Pixel e copie o número do ID. Cole em `META_PIXEL_ID` no config. O evento "Lead" é disparado quando alguém envia o formulário.

**Google Tag (GA4 ou Google Ads):** no Google Analytics ou Google Ads, copie o id de medição (começa com `G-` ou `AW-`). Cole em `GOOGLE_TAG_ID`. O evento "generate_lead" é disparado quando alguém envia o formulário.

Deixar `''` (vazio) significa desligado — nenhum script extra carrega.

---

## 8. Como testar se o lead chegou

1. Com a página rodando (`npm run dev`), preencha o formulário com um telefone seu e envie.
2. Confira no destino escolhido:
   - **Google Planilhas:** uma linha nova com seus dados (a primeira vez pode demorar alguns segundos).
   - **HubSpot:** contato novo em Contatos.
   - **Trello/ClickUp:** cartão/tarefa nova.
   - **Zapier/n8n:** a execução aparece como concluída no histórico.
3. Envie o link com parâmetros de teste para validar as UTMs, ex.: `http://localhost:5173/?utm_source=instagram&utm_medium=social&utm_campaign=teste` — a coluna utmSource deve mostrar `instagram`.

---

## 9. Como publicar online (Vercel ou Netlify)

1. Antes de publicar, rode `npm run build`. Se terminar sem erro, a pasta `dist` está pronta.
2. **Vercel:** crie uma conta grátis em https://vercel.com, clique em "Add New > Project", importe a pasta do projeto (pelo GitHub, ou com o botão de arrastar a pasta usando o Vercel CLI). A Vercel detecta o projeto sozinha e publica em um endereço tipo `seusite.vercel.app`.
3. **Netlify:** crie uma conta grátis em https://netlify.com, arraste a pasta `dist` para a área de "Deploys" e pronto — seu site entra no ar em um endereço tipo `seusite.netlify.app`.
4. Depois de publicar, troque o domínio próprio quando quiser (nas configurações da Vercel ou Netlify, seção "Domains").

> Atenção: em Vercel/Netlify você conecta o repositório do projeto; a cada `git push` o site atualiza sozinho.

---

## 10. Problemas comuns e soluções

| Problema | Provável causa e solução |
|---|---|
| A página fica branca ou dá erro ao rodar | Faltou `npm install`. Rode o comando e depois `npm run dev`. |
| Aviso laranja "Configuração pendente" na tela | Só aparece no seu computador (nunca no site publicado). Significa que o WhatsApp ou o destino do lead ainda estão no valor de exemplo. Edite o `src/config.ts`. |
| O lead não chega na planilha | Confira se o link termina em `/exec` (e não `/dev`), se a implantação do Apps Script foi feita com acesso "Qualquer pessoa" e se o `type` no config é `'googleSheets'`. Reimplante o Apps Script se mudou o código. |
| Nada acontece ao enviar o formulário | Veja se os campos obrigatórios em `REQUIRED_FIELDS` estão preenchidos no formulário — as mensagens de erro aparecem embaixo de cada campo. |
| As cores não mudaram | Confirme que editou `COLORS` em `src/config.ts` e salvou o arquivo. A página atualiza sozinha ao salvar. |
| O WhatsApp abre sem a mensagem | O texto da mensagem vem de `WHATSAPP_MESSAGE_TEMPLATE`; confira se usou `{nome}` e `{situacao}` entre chaves. |
| Erro no terminal ao rodar o build | Leia a mensagem: normalmente é uma vírgula ou aspas faltando no `config.ts`. O editor normalmente sublinha a linha do problema em vermelho. |

---

## 11. Checklist final antes de entregar para o cliente

- [ ] Nome da empresa, cidade e logo corretos em todo o site
- [ ] Número do WhatsApp testado — a mensagem chega no celular do cliente
- [ ] Foto de fundo aprovada pelo cliente
- [ ] Cores conferidas com a identidade visual
- [ ] Frases do rotativo revisadas (sem promessas que não se pode garantir)
- [ ] Opções da lista suspensa fazem sentido para o negócio
- [ ] Destino dos leads configurado e testado com um envio real
- [ ] Meta Pixel e/ou Google Tag instalados (se o cliente tiver as contas)
- [ ] Título e descrição do SEO revisados
- [ ] Link de privacidade apontando para uma página real
- [ ] Teste final: formulário enviado do celular e recebido no destino
- [ ] Site publicado no endereço final e abrindo corretamente no celular

---

*Qualquer dúvida sobre um campo específico, consulte a tabela da seção 3 — cada item diz onde o campo aparece na página.*
