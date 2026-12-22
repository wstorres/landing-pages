# AUDITORIA DE CONVERSÃO (CRO) — JUVENTUS BARBEARIA (`template-cab-v1`)

**Data:** 2026-12-22  
**Projeto:** `template-cab-v1` (`juventus-barbearia-pirituba`)  
**Segmento:** Barbearia masculina (Pirituba, São Paulo - SP)  
**Objetivo comercial:** Captação de leads para agendamento de corte masculino e barba  

---

## Resumo Executivo

- **Build e Typecheck:** `pnpm run check` e `pnpm run build` executados com sucesso (código de saída `0`).
- **Pendências críticas antes de publicar:**
  1. `WHATSAPP_NUMBER` está vazio em `src/config.ts` (botões flutuantes e barra mobile ficam desativados até o preenchimento).
  2. `VITE_LEAD_API_URL` / `LEAD_API_URL` está pendente (formulário configurado em `centralApi`, aguardando endpoint).
  3. Dados comerciais vazios no briefing (`CNPJ`, `endereço completo`, `horário`, `telefone`, `e-mail`, `redes sociais`).

---

## Checklist por Bloco

### A. Mensagem e oferta
- ✅ **Proposta de valor clara:** `HERO_TITLE` ("Corte Masculino e Barba / em Pirituba, São Paulo") e `HERO_SUBTITLE` em `src/config.ts` comunicam serviço, público e região.
- ✅ **Caminho de conversão único:** Formulário nativo na primeira dobra (`src/components/Hero.tsx` + `src/components/LeadForm.tsx`).

### B. Primeira dobra
- ✅ **H1 comercial e formulário visível:** H1 único e formulário posicionados na primeira dobra em desktop.
- ⚠️ **Médio — Imagem do Hero:** `HERO_IMAGE` aponta para URL externa do Pexels; recomenda-se substituir por foto própria da barbearia em WebP/AVIF.

### C. Captação de leads
- ✅ **Campos mínimos:** 4 campos (`nome`, `telefone`, `email` opcional, `situacao` com 4 opções de barbearia), sem CPF.
- ⚠️ **Crítico — API Central pendente:** `LEAD_API_URL` está vazia em `src/config.ts`. Sem o endpoint configurado, o envio real não grava leads.

### D. Chamadas para ação
- ⚠️ **Alto — WhatsApp não configurado:** `WHATSAPP_NUMBER` está vazio em `src/config.ts`; `floatingWhatsApp.enabled` e `mobileBarConfig.enabled` estão condicionados a ele.

### E. Estrutura e persuasão
- ✅ **Ordem das seções:** Hero + Formulário, TrustBar, A Barbearia (`aboutSection`), Como Funciona (`howItWorksSection`), Dúvidas Frequentes (`faqSection`), Contato e Rodapé.

### F. Copy e palavras-chave
- ✅ **SEO local:** Palavra-chave principal ("Barbearia em Pirituba") e secundárias ("corte masculino", "barba") integradas naturalmente em `src/config.ts` e `index.html`.

### G. Confiança e conformidade
- ✅ **Sem provas fictícias:** Nenhum número inventado, depoimento falso ou promessa exagerada.
- ⚠️ **Médio — Dados comerciais:** Endereço completo, horário de funcionamento, telefone e CNPJ estão pendentes em `src/config.ts`.

### H. UX, UI e acessibilidade
- ✅ **Tipografia e tema:** Fonte `Montserrat` carregada em `index.html`; paleta masculina configurada no objeto `theme` em `src/config.ts`.
- ⚠️ **Baixo — Classes Tailwind residuais:** `Select-String` identificou classes utilitárias (`text-teal-300`, `bg-emerald-50`, `bg-amber-100`) em `Hero.tsx`, `Footer.tsx`, `LeadForm.tsx`, `TrustBar.tsx`, `WhatsAppFloat.tsx` e `ConfigBanner.tsx` herdadas do template.
- 🔍 **Requer verificação:** Navegação por teclado e contraste em tela real (375px e 1440px) não testados em navegador nesta execução.

### I. SEO
- ✅ **Meta tags e Favicon:** `index.html` limpo de resíduos do template, com `title`, `description`, `robots`, Open Graph e favicon SVG (`/img/logo-juventus.svg`).
- ⚠️ **Baixo — Canonical:** `SEO.canonicalUrl` vazio em `src/config.ts` (aguardando domínio definitivo).

### J. Performance
- ✅ **Bundle de produção:** `dist/assets/index-Biwp2NEP.js` (`177.77 kB` / gzip `57.68 kB`) e `dist/assets/index-DwXIF6RV.css` (`20.94 kB` / gzip `4.76 kB`).
- 🔍 **Requer verificação:** Métricas Lighthouse (LCP, INP, CLS) não medidas em navegador nesta execução.

### K. Rastreamento
- ✅ **IDs vazios por padrão:** `ga4Id`, `gtmId` e `metaPixelId` vazios em `src/config.ts` e `index.html` limpo (sem GTM hardcoded).

### L. LGPD
- ✅ **Base legal e finalidade:** `PRIVACY_CONFIG` e `footerConfig.privacyText` configurados para a Juventus Barbearia.
