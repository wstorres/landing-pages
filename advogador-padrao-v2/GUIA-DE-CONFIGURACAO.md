# Guia de Configuração — Landing Page de Captura de Leads

Este projeto é um template configurável em React + Vite + TypeScript + Tailwind CSS. Você pode adaptar **toda a página** editando apenas `src/config.ts` e substituindo as imagens em `public/img/`.

## 1. O que instalar e como visualizar
1. Instale o **Node.js LTS** (versão 18 ou superior) e um editor como o **VS Code**.
2. No terminal, dentro da pasta `advogador-padrao-v2`, rode:
   ```bash
   npm install
   npm run dev
   ```
3. Abra o endereço mostrado no terminal (ex.: `http://localhost:5173`).
4. Antes de entregar ao cliente, rode `npm run check` e `npm run build`.

## 2. Tabela de campos de `src/config.ts`

| Campo | O que é | Exemplo | Onde aparece |
| :--- | :--- | :--- | :--- |
| `BRAND_NAME` | Nome da clínica/empresa | `'Clínica Sorriso'` | Topo, Hero, Rodapé, SEO |
| `BRAND_SLOGAN` | Slogan opcional | `'Implantes com segurança'` | Topo (abaixo do nome) |
| `LOGO_PATH` | Caminho do logo em `public/` | `'/img/logo.png'` | Cabeçalho |
| `WHATSAPP_NUMBER` | Número com DDI + DDD | `'5511988887777'` | Todos os botões WhatsApp |
| `whatsapp.messages` | Mensagens prontas por contexto | `'Olá! Quero agendar...'` | Links do WhatsApp |
| `theme` | Cores da marca | `{ primary: '#0F2942', ... }` | Toda a página |
| `headerConfig` | Liga/desliga menu e botão | `{ showMenu: true, ... }` | Cabeçalho |
| `HERO_IMAGE` | Foto de fundo do Hero | `'/img/hero-implante.jpg'` | Fundo da primeira tela |
| `overlayColor` / `overlayOpacity` | Camada escura sobre a foto | `'#091A2B'` / `0.72` | Hero |
| `HERO_ROTATING_PHRASES` | Frases que alternam a cada 3,5s | `['Falta um dente?']` | Hero |
| `formConfig` | Modo (`native`/`embed`), campos e textos | `fields: [...]` | Card à direita |
| `formEffects` | Tremor inicial e brilho periódico | `{ enabled: true, ... }` | Card do formulário |
| `leadDestination` | Para onde vão os leads | `'googleSheets'` | Envio do formulário |
| `howItWorksSection` / `faqSection` / `contactSection` | Seções opcionais (`enabled: true/false`) | `{ enabled: true, ... }` | Corpo da página |
| `tracking` | Meta Pixel e Google Tag | `{ metaPixelId: '...' }` | `<head>` / scripts |

## 3. Como trocar logo, imagem de fundo e cores
- **Logo**: coloque seu arquivo em `public/img/logo.png` e altere `LOGO_PATH = '/img/logo.png'`.
- **Imagem de fundo**: coloque uma imagem WebP ou JPG leve em `public/img/` e atualize `HERO_IMAGE`.
- **Cores**: edite os códigos hexadecimais em `theme` dentro de `src/config.ts`.

## 4. Como usar formulário Embed
Em `formConfig.mode`, troque `'native'` por `'embed'`.
- Para **iframe** (Google Forms, Typeform, Tally): preencha `formConfig.embed.type = 'iframe'` e `iframeUrl`.
- Para **HTML/script** (RD Station, HubSpot): preencha `type = 'html'` e cole o código em `html` (use apenas código de fonte confiável).

## 5. Como configurar o destino dos leads
- **Google Planilhas (`googleSheets`)**:
  1. Crie uma planilha no Google Sheets e vá em **Extensões > Apps Script**.
  2. Cole o código abaixo, publique como **App da Web** (acesso: *Qualquer pessoa*) e cole a URL em `leadDestination.googleSheetsUrl`:
     ```javascript
     function doPost(e) {
       var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
       var data = JSON.parse(e.postData.contents);
       sheet.appendRow([new Date(), data.nome, data.telefone, data.email, data.situacao, data.utm_source]);
       return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
     }
     ```
- **HubSpot (`hubspot`)**: preencha `hubspotPortalId` e `hubspotFormGuid`.
- **Trello / ClickUp / Webhook (`webhook`)**: crie um cenário no **Make** ou **Zapier** com gatilho *Custom Webhook*, conecte ao Trello/ClickUp e cole a URL em `leadDestination.webhookUrl`.

## 6. Como publicar (Vercel ou Netlify)
1. Suba o repositório no GitHub.
2. Na Vercel ou Netlify, importe o projeto e defina o **Root Directory** como `advogador-padrao-v2`.
3. Build command: `npm run build` | Output directory: `dist`.

## 7. Problemas comuns
- **Texto do Hero difícil de ler**: aumente `overlayOpacity` para `0.8`.
- **WhatsApp abre com número errado**: confira se `WHATSAPP_NUMBER` tem `55` + DDD + número, sem espaços ou traços.

## 8. Seção de Recomendações (Depoimentos)
A seção fica logo abaixo de "Quem somos" e é controlada pelo bloco `recomendacoes` em `src/config.ts`.

### Como trocar as recomendações manuais
1. Mantenha `fonte: 'manual'`.
2. Edite o array `itens` (máximo de 6 itens exibidos, ordenados da data mais recente para a mais antiga).
3. Campos de cada item:
   - `nome`: nome do cliente
   - `texto`: depoimento (exibido em até 5 linhas, com reticências se passar disso)
   - `nota`: número de 1 a 5 (opcional)
   - `data`: formato `AAAA-MM` ou `AAAA-MM-DD` (usado para ordenar do mais recente para o mais antigo)
   - `origem`: ex.: `'Manual'`, `'Google'`, `'Instagram'`
4. Para ocultar a seção inteira, defina `enabled: false`.
5. Se houver 3 ou menos itens, as setas do carrossel ficam ocultas automaticamente.

### Como ligar o Google Meu Negócio
1. Em `src/config.ts`, altere `fonte: 'google'` no bloco `recomendacoes`.
2. A página buscará as avaliações na função serverless da Cloudflare em `/api/avaliacoes` (`functions/api/avaliacoes.ts`), com **cache de 24 horas**.
3. **Nunca** coloque a chave da API do Google no código do front-end (`src/`).
4. Se a API falhar ou retornar vazio, o site usa automaticamente os `itens` manuais do `src/config.ts`, sem quebrar a página.
5. Os cartões vindos da API exibem a atribuição **Google**.

### Variáveis secretas para criar na Cloudflare Pages
No painel da Cloudflare: **Workers & Pages > seu projeto > Settings > Variables and Secrets**, adicione como **Secret** (criptografadas):
- `GOOGLE_PLACE_ID`: o Place ID da ficha do Google Meu Negócio da empresa.
- `GOOGLE_API_KEY`: a chave de API do Google Cloud com a **Places API** habilitada (recomenda-se restringir a chave apenas à Places API).

Após salvar as variáveis, faça um novo deploy na Cloudflare Pages para ativá-las.

## 9. SEO e Indexação no Google

### Antes de publicar
1. **Domínio definitivo e Canonical:** em `src/config.ts`, preencha `SEO.canonicalUrl` com a URL final do site (ex.: `'https://www.seusite.adv.br/'`).
2. **Sitemap:** atualize `public/sitemap.xml` substituindo `https://seusite.com.br/` pelo domínio definitivo.
3. **Imagem Open Graph (1200×630):** gere uma imagem de compartilhamento `1200x630` (WebP ou JPG), coloque em `public/img/` e atualize `og:image` e `twitter:image` em `index.html`.
4. **Favicons em múltiplas resoluções:** o projeto já usa `/img/logo-justica-verde.svg` como ícone principal; se desejar maior compatibilidade, gere `favicon-32x32.png` e `apple-touch-icon.png` (180×180) em `public/` e adicione os `<link>` correspondentes em `index.html`.
5. **Dados reais do escritório:** substitua os campos `(Informar)` de telefone, e-mail e OAB em `src/config.ts`, e preencha os depoimentos reais em `recomendacoes.itens`.

### Passo a passo de indexação (Google Search Console)
1. **Publique** o site no domínio definitivo com HTTPS ativo.
2. Acesse o **Google Search Console** e **verifique a propriedade** (por DNS/TXT ou tag HTML).
3. No menu **Sitemaps**, envie a URL `https://seu-dominio/sitemap.xml`.
4. Em **Inspeção de URL**, cole a URL da página inicial e clique em **Solicitar indexação**.
5. Acompanhe **impressões, cliques e erros de rastreamento** nas semanas seguintes.

> **Aviso importante:** a indexação no Google leva de **dias a semanas**. Nunca prometa posicionamento ou indexação garantida.

## 10. Rastreamento, Consentimento e Remarketing

**Regra principal:** ID vazio = ferramenta desativada. Nenhum script de terceiros carrega sem ID preenchido e sem consentimento válido do visitante.

### Onde colocar cada ID
Preencha as variáveis públicas no arquivo `.env.local` (local) ou no painel da hospedagem (Vercel / Netlify / Cloudflare Pages):

| Variável | Ferramenta | Exemplo |
| :--- | :--- | :--- |
| `VITE_GA4_ID` | Google Analytics 4 | `G-XXXXXXXXXX` |
| `VITE_GTM_ID` | Google Tag Manager | `GTM-XXXXXXX` |
| `VITE_META_PIXEL_ID` | Meta Pixel | `1234567890123456` |
| `VITE_GADS_ID` | Google Ads | `AW-123456789` |
| `VITE_GADS_CONVERSION_LABEL` | Rótulo de conversão Google Ads | `AbCdEfGhIjKl` |

> **Atenção:** nunca coloque credenciais administrativas ou tokens privados em variáveis `VITE_`.

### Como alterar o texto do banner
Em `src/config.ts`, dentro do objeto `tracking`, edite:
- `cookieBannerText`: mensagem exibida no banner de cookies.
- `cookiesPolicyUrl`: URL da política de privacidade/cookies (padrão: `'/privacidade'`).
- `enableCookieBanner`: exibe ou oculta o banner (`true` / `false`).
- `requireConsent`: exige consentimento antes de carregar scripts (`true` / `false`).

### Como ligar ou desligar o remarketing
Em `src/config.ts`, dentro do objeto `tracking`, altere:
- `enableRemarketing: true` (ativa Meta Pixel e Google Ads remarketing após aceite de marketing).
- `enableRemarketing: false` (desativa remarketing mesmo se houver IDs configurados).

### Como testar com modo de depuração e Meta Pixel Helper
1. Abra o DevTools do navegador (**F12**) → aba **Rede (Network)** e confirme que, **antes do aceite**, nenhum script de `googletagmanager.com` ou `connect.facebook.net` é carregado.
2. Clique em **Aceitar** (ou **Preferências** e ative Análise/Marketing).
3. Para **Meta Pixel**: instale a extensão **Meta Pixel Helper** no Chrome e verifique os eventos `PageView`, `Lead` e eventos customizados (`cta_click`, `whatsapp_click`, `form_start`, `form_submit`).
4. Para **GA4 / Google Ads**: use o **Google Tag Assistant** ou o **DebugView** no GA4.
5. Para **revogação**: clique em **Gerenciar cookies** no rodapé, desmarque as categorias e clique em **Salvar preferências**. Nenhum novo evento deve ser enviado.
6. Confirme na aba **Rede** que nenhum dado pessoal (nome, CPF, telefone, e-mail) aparece nas requisições de analytics.
