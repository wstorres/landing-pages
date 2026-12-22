# Guia de Configuração — Juventus Barbearia (`template-cab-v2`)

## 1. Visão Geral
Landing Page para captação de leads e agendamentos da **Juventus Barbearia** (Pirituba, São Paulo), construída com React, Vite, TypeScript e Tailwind CSS.

## 2. Instalar e Rodar
```bash
pnpm install
pnpm run dev      # Ambiente local
pnpm run check    # Verificação TypeScript
pnpm run build    # Build de produção em dist/
```

## 3. Configuração (`src/config.ts`)
- **Dados comerciais (`BUSINESS_INFO`)**: preencha CNPJ, endereço completo, telefone, e-mail, horário e redes sociais.
- **WhatsApp (`WHATSAPP_NUMBER`)**: informe DDI+DDD+número (apenas dígitos, ex: `5511999999999`).
- **Cores e fundos (`theme`)**: todas as cores da página vêm exclusivamente do objeto `theme` e são injetadas como variáveis CSS no `src/main.tsx`.
- **Formulário (`FORM_CONFIG`)**: personalize campos, opções de serviço e subtítulo.
- **SEO (`SEO`)**: preencha `canonical` com o domínio definitivo e atualize `public/robots.txt` e `public/sitemap.xml`.
- **Remarketing (`tracking`)**: configure `VITE_GA4_ID`, `VITE_GTM_ID`, `VITE_META_PIXEL_ID` e `VITE_GADS_ID` no `.env` (ou painel do Cloudflare Pages). ID vazio mantém a ferramenta desativada.

## 4. Publicação no Cloudflare Pages Free
1. Conecte o repositório no Cloudflare Pages.
2. **Root directory**: `template-cab-v2`
3. **Build command**: `pnpm run build`
4. **Build output directory**: `dist`
5. Adicione as variáveis públicas (`VITE_LP_ID`, `VITE_LEAD_API_URL`, etc.) nas configurações do projeto.

## 5. Indexação (Google Search Console)
1. Após publicar no domínio definitivo, acesse o Google Search Console.
2. Verifique a propriedade do domínio.
3. Envie o `sitemap.xml` e solicite a indexação da URL principal.
4. A indexação ocorre de forma orgânica ao longo de dias ou semanas.
