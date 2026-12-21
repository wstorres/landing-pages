# AUDITORIA DE CONVERSÃO (CRO) — CONTABILIT ESCRITÓRIO DE CONTABILIDADE

**Data:** 2026-12-21  
**Projeto:** `template-cont-v1` (`f:\vibe-coding\Landing-page\template-cont-v1`)  
**Segmento:** Contabilidade (Profissionais liberais, autônomos e PMEs — São Paulo - Capital)  
**Objetivo comercial:** Captação de leads qualificados via formulário nativo e WhatsApp

---

## Resumo Executivo

- **Build & Typecheck (`pnpm run check` e `pnpm run build`):** ✅ Aprovados sem erros (`dist/` gerado com sucesso em 22.58s).
- **Pendências identificadas pelo `check-config.mjs`:**
  - `WHATSAPP_NUMBER` está com valor de exemplo (`5511999999999`).
  - `VITE_LEAD_API_URL` / `LEAD_API_URL` está vazio (integração central pendente).

---

## Checklist de Auditoria

### A. Mensagem e oferta
- **Título e conteúdo coerentes com a intenção de busca:** ✅ Adequado — `HERO_TITLE` ("Contabilidade Estratégica e Segura em São Paulo") e `HERO_SUBTITLE` em `src/config.ts` alinham-se ao público de profissionais liberais, autônomos e PMEs.
- **Oferta principal e caminho de conversão prioritário:** ✅ Adequado — Formulário nativo na primeira dobra + CTA de WhatsApp.
- **Clareza em 5 segundos:** ✅ Adequado — Primeira dobra apresenta o que faz, para quem é e o próximo passo.
- **Diferenciais comprováveis:** ✅ Adequado — Sem métricas ou depoimentos fictícios; `aboutSection.stats` usa dados qualitativos verificáveis.

### B. Primeira dobra (Hero)
- **H1 comercial único:** ✅ Adequado — Configurado via `HERO_TITLE` em `Hero.tsx`.
- **Formulário visível na primeira dobra (desktop) e acessível no mobile:** ✅ Adequado — Estrutura preservada de `template-adv-v2`.
- **Imagem relevante ao segmento:** ✅ Adequado — `HERO_IMAGE` configurada em `src/config.ts`.

### C. Captação de leads
- **Campos mínimos:** ✅ Adequado — 4 campos (`nome`, `telefone`, `email` opcional, `situacao` select).
- **CPF:** ✅ Adequado — Não solicitado, conforme briefing.
- **Validação, honeypot e confirmação do backend:** ✅ Adequado — Implementado em `LeadForm.tsx` e `src/lib/leads.ts`.
- **Integração central:** ⚠️ Ajustar (Pendente) — `LEAD_API_URL` vazia; aguardando endpoint definitivo.

### D. Chamadas para ação e WhatsApp
- **WhatsApp:** ⚠️ Ajustar (Pendente) — `WHATSAPP_NUMBER` com número de exemplo `5511999999999`.

### E. SEO e Remarketing
- **Title, Meta Description, OG, Twitter Cards, Canonical, Sitemap, Robots:** ✅ Adequado — Configurados em `index.html`, `src/config.ts` e `public/sitemap.xml`.
- **Tracking e Consentimento (LGPD):** ✅ Adequado — `TrackingScripts.tsx` e `src/lib/tracking.ts` com Consent Mode e IDs vazios por padrão (nenhum script dispara sem ID e sem aceite).

### F. Verificações em navegador (375px / 1440px / Lighthouse / dataLayer)
- **Responsividade, teclado e Lighthouse mobile:** 🔍 Requer verificação em navegador após publicação ou `pnpm run preview`.
