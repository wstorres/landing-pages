# Guia de Configuração — Landing Page de Captura de Leads

Este projeto é um template configurável em React + Vite + TypeScript + Tailwind CSS. Você pode adaptar **toda a página** editando apenas `src/config.ts` e substituindo as imagens em `public/img/`.

## 1. O que instalar e como visualizar
1. Instale o **Node.js LTS** (versão 18 ou superior) e um editor como o **VS Code**.
2. No terminal, dentro da pasta `implante-dent-lead`, rode:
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
| `HERO_IMAGE` | Foto de fundo do Hero | `'/img/Banner-transplante-Capilar-12.jpg'` | Fundo da primeira tela |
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
2. Na Vercel ou Netlify, importe o projeto e defina o **Root Directory** como `implante-dent-lead`.
3. Build command: `npm run build` | Output directory: `dist`.

## 7. Problemas comuns
- **Texto do Hero difícil de ler**: aumente `overlayOpacity` para `0.8`.
- **WhatsApp abre com número errado**: confira se `WHATSAPP_NUMBER` tem `55` + DDD + número, sem espaços ou traços.
