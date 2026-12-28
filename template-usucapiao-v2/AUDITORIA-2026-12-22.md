# AUDITORIA DE CONVERSÃO (CRO) — `template-reg-v2` (A1 Regularização de Imóveis)

**Data:** 2026-12-22  
**Projeto:** `template-reg-v2` (`F:\vibe-coding\Landing-page\template-reg-v2`)  
**Build:** `pnpm run check` e `pnpm run build` executados com sucesso (`dist/index.html` 1.77 kB, `dist/assets/index-DFfE6ELf.css` 25.12 kB, `dist/assets/index-BBI0X21T.js` 176.72 kB).  
**Verificação em navegador (375px / 1440px / Lighthouse):** Não executada nesta sessão; itens dependentes de medição ao vivo estão marcados como `🔍 Requer dados ou verificação`.

---

## 1. Resumo Executivo

| Bloco | Status | Observação |
| :--- | :---: | :--- |
| **A. Mensagem e oferta** | ✅ 100% | H1, subtítulo e oferta de análise preliminar alinhados ao briefing |
| **B. Primeira dobra** | ✅ 100% | Hero com formulário nativo, badges de confiança e contraste AA |
| **C. Captação de leads** | ⚠️ 83% | `LEAD_API_URL` pendente (esperado pelo briefing); máscara, validação e honeypot ativos |
| **D. Chamadas para ação** | ⚠️ 75% | `WHATSAPP_NUMBER` vazio no briefing; CTAs principais e barra mobile configurados |
| **E. Estrutura e persuasão** | ✅ 100% | Ordem completa: Hero + Form, TrustBar, Problemas, Especialidades, Como funciona, FAQ, Contato, CTA Final |
| **F. Copy e palavras-chave** | ✅ 100% | Copy sem pontos finais, focada em Anistia, Habite-se, Usucapião, Averbação e Desdobro |
| **G. Confiança e conformidade** | ⚠️ 50% | Sem provas inventadas (`stats: []`, `recomendacoes.enabled: false`), mas CNPJ/endereço/telefone estão vazios no briefing |
| **H. UX, UI e acessibilidade** | 🔍 Verificar | `prefers-reduced-motion` e `alt` presentes; contraste e Tab dependem de inspeção no Chrome |
| **I. SEO** | ✅ 100% | `index, follow`, `title`, `description`, `og:*` e fonte `Montserrat` configurados |
| **J. Performance** | 🔍 Verificar | Build enxuto; LCP/INP/CLS dependem de Lighthouse Mobile após publicação |
| **K. Rastreamento** | ✅ 100% | `TrackingScripts.tsx`, `tracking.ts` e `/privacidade` configurados; IDs GA4/GTM/Pixel aguardam preenchimento |
| **L. LGPD** | ✅ 100% | `PRIVACY_CONFIG`, `footerConfig.privacyText` e rota `/privacidade` ativos |
| **M. Operação do lead** | 🔍 Verificar | Aguarda definição de `VITE_LEAD_API_URL`, `WHATSAPP_NUMBER` e SLA de atendimento |

**Critério Final:** A LP está tecnicamente pronta e com build aprovado, mas **aguarda o preenchimento dos dados comerciais vazios no briefing** (`WHATSAPP_NUMBER`, `VITE_LEAD_API_URL`, `CNPJ`, `endereço`, `e-mail` e IDs de tracking) antes de ir para campanha paga.
