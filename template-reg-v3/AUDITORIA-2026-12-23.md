# AUDITORIA DE CONVERSÃO (CRO) — Regulariza SP (`template-reg-v3`)

**Data:** 2026-12-23  
**Projeto:** `f:\vibe-coding\Landing-page\template-reg-v3`  
**Referência visual:** `https://concepcao.arq.br/`  
**Objetivo comercial:** Captação de leads para regularização de imóveis em São Paulo - Capital

---

## Resumo do Checklist

| Bloco | Item | Status | Evidência / Observação |
| :--- | :--- | :---: | :--- |
| **A. Mensagem e oferta** | Proposta de valor clara em 5 segundos | ✅ Adequado | `HERO_TITLE` e `HERO_SUBTITLE` em `src/config.ts` |
| **A. Mensagem e oferta** | Dores específicas do segmento | ✅ Adequado | Escritura, Habite-se, alvará, AVCB, IPTU, inventário |
| **B. Primeira dobra** | H1 único com palavra-chave principal | ✅ Adequado | "Regularização de Imóveis em São Paulo - Capital" |
| **B. Primeira dobra** | CTA visível sem rolar | ✅ Adequado | Botões e formulário configurados na dobra inicial |
| **C. Captação de leads** | Campos mínimos (4 campos, sem CPF) | ✅ Adequado | `nome`, `telefone`, `email` (opcional), `situacao` |
| **C. Captação de leads** | Máscara de telefone e validação | ✅ Adequado | `src/components/LeadForm.tsx` |
| **C. Captação de leads** | API central pendente documentada | ⚠️ Ajustar | `VITE_LEAD_API_URL` vazia (modo demonstração local) |
| **D. Chamadas para ação** | WhatsApp com mensagem contextual | ⚠️ Ajustar | `WHATSAPP_NUMBER` vazio no `src/config.ts` |
| **E. Estrutura e persuasão** | Ordem das seções e FAQ | ✅ Adequado | Hero, TrustBar, Sobre, Especialidades, Como Funciona, FAQ, Contato |
| **F. Técnico e SEO** | `pnpm run check` e `pnpm run build` | ✅ Adequado | Tipagem e build de produção validados |
| **F. Técnico e SEO** | Lighthouse Mobile (Perf/SEO/A11y) | 🔍 Requer verificação | Não executado em servidor local nesta sessão |

## Pendências para Produção
1. Preencher `WHATSAPP_NUMBER` em `src/config.ts`
2. Configurar `VITE_LEAD_API_URL` com o endpoint da API central
3. Preencher `SEO.canonicalUrl` com o domínio definitivo e `footerConfig.cnpj`
4. Adicionar IDs de rastreamento (`VITE_GA4_ID`, `VITE_GTM_ID`, `VITE_META_PIXEL_ID`) quando disponíveis
