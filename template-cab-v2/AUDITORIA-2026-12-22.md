# Auditoria de Conversão (CRO) — `template-cab-v2` (Juventus Barbearia)

**Data:** 2026-12-22  
**Segmento:** Barbearia (`São Paulo - Pirituba`)  
**Objetivo:** Captação de leads para agendamento via formulário e WhatsApp

---

## Resumo dos Blocos

- **A. Mensagem e oferta:** ✅ Adequado — Hero comunica claramente o serviço ("Barbearia em Pirituba · São Paulo"), público e próximo passo (`src/App.tsx`, `src/config.ts`).
- **B. Primeira dobra:** ✅ Adequado — H1 único, CTA principal visível sem rolagem em desktop e mobile (`src/App.tsx`).
- **C. Captação de leads:** ✅ Adequado — 4 campos (`name`, `whatsapp`, `email`, `service`), máscara BR, `inputMode`, `autoComplete`, honeypot, loading e feedback honesto para API pendente (`src/components/LeadForm.tsx`, `src/lib/leads.ts`).
- **D. Chamadas para ação:** ✅ Adequado — CTAs em formato pill com alto contraste (`#19B54A` sobre `#FFFFFF` e `#0F171A`), repetidos após seções estratégicas.
- **E. Estrutura e persuasão:** ✅ Adequado — Ordem fiel à referência (`cabeloebarba.cortevisagismo.com.br`), com dor/problema, galeria, 5 diferenciais, como funciona, comparador interativo, métricas, localização, escassez, FAQ e contato.
- **F. Copy e palavras-chave:** ✅ Adequado — Palavra-chave principal (`barbearia em Pirituba`) e secundárias aplicadas naturalmente (`src/config.ts`, `index.html`).
- **G. Confiança e conformidade:** ⚠️ Ajustar — `CNPJ`, `address` completo, `phone`, `email` e `WHATSAPP_NUMBER` estão vazios no briefing e precisam ser preenchidos em `src/config.ts`.
- **H. UX, UI e acessibilidade:** ✅ Adequado — Contraste >= 4.5:1, `prefers-reduced-motion`, navegação por teclado, `aria-expanded` e `aria-label`.
- **I. SEO:** ✅ Adequado (com pendência de domínio) — `index.html` com title, description, OG, JSON-LD `BarberShop`, `public/robots.txt` e `public/sitemap.xml`. Preencher `SEO.canonical` quando houver domínio definitivo.
- **J. Performance:** 🔍 Requer verificação — Build de produção aprovado (`dist/assets/index-DVxBfbzv.js` 183.11 kB, `index-BvsKnZgG.css` 13.73 kB). Lighthouse mobile não executado em ambiente local.
- **K. Rastreamento:** ✅ Adequado — Consent Mode v2 padrão negado, banner de cookies (`src/components/CookieBanner.tsx`), eventos `page_view`, `cta_click`, `whatsapp_click`, `form_start`, `form_submit`, `lead_created`, `conversion` sem dados pessoais (`src/lib/tracking.ts`).
- **L. LGPD:** ✅ Adequado — Nenhum segredo no frontend, sem armazenamento desnecessário de dados pessoais.
- **M. Operação do lead:** ⚠️ Ajustar — `VITE_LEAD_API_URL` pendente para ativar gravação na API central.
