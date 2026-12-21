# AUDITORIA DE CONVERSÃO (CRO) — `template-adv-v2` (Pós-Ajustes)

**Data:** 2026-12-20  
**Projeto:** `Advocacia Cardoso e Associados` (`template-adv-v2`)  
**URL Publicada:** `https://adv2.upndata.workers.dev/`  
**Segmento / Normas:** Advocacia Previdenciária e Civil (OAB Provimento 205/2021)  
**Objetivo comercial:** Captação de leads qualificados via WhatsApp e formulário nativo  

---

## 1. Resumo Executivo

| Bloco | Adequados | Status Geral |
| :--- | :---: | :--- |
| A. Mensagem e oferta | 100% | ✅ Adequado |
| B. Primeira dobra | 100% | ✅ Adequado (`LeadForm` movido para o Hero) |
| C. Captação de leads | 83% | ⚠️ Ajustar (`LEAD_API_URL` pendente) |
| D. Chamadas para ação | 75% | ⚠️ Ajustar (`WHATSAPP_NUMBER` de exemplo) |
| E. Estrutura e persuasão | 100% | ✅ Adequado |
| F. Copy e palavras-chave | 100% | ✅ Adequado |
| G. Confiança e conformidade | 85% | ⚠️ Ajustar (conferir dados reais OAB/CNPJ) |
| H. UX, UI e acessibilidade | 100% | ✅ Adequado |
| I. SEO | 100% | ✅ Adequado (`canonical` preenchido, Lighthouse SEO 100) |
| J. Performance | 67% | ⚠️ Ajustar (TBT 3,640 ms / Performance 60 no Lighthouse) |
| K. Rastreamento | 80% | ⚠️ Ajustar (IDs de GA4/GTM/Pixel) |
| L. LGPD | 100% | ✅ Adequado |
| M. Operação do lead | 33% | 🔍 Requer dados externos (SLA/API) |

**Visão geral:** Após os ajustes de CRO, o formulário está na primeira dobra (`Hero.tsx`), o formulário duplicado foi removido de `#contato` (substituído pelo card de localização/Google Maps), o badge `"Não cobramos consulta"` foi removido em conformidade com a OAB, e o `canonical` foi configurado (`https://adv2.upndata.workers.dev/`), atingindo **SEO 100** e **Acessibilidade 92** no Lighthouse. Para liberar a campanha, restam `WHATSAPP_NUMBER` real, `VITE_LEAD_API_URL` e IDs de analytics.

---

## 2. Checklist Completo por Bloco

### A. Mensagem e oferta
- **Message match:** ✅ | — | `Hero.tsx` + `config.ts` (`HERO_TITLE`: "Advocacia Previdenciária e Civil em São Paulo").
- **Oferta e caminho prioritário:** ✅ | — | CTA para WhatsApp e `LeadForm` visíveis na primeira dobra.

### B. Primeira dobra
- **H1 comercial + subtítulo:** ✅ | — | `Hero.tsx` renderiza `<h1>` único com `HERO_TITLE` e `HERO_SUBTITLE`.
- **CTA e formulário visíveis sem rolar:** ✅ | — | `LeadForm` na coluna direita do Hero (`lg:col-span-5`) e CTAs na esquerda.

### C. Captação de leads
- **Campos mínimos, validação e sem duplicidade:** ✅ | — | Formulário único na página (no Hero); `#contato` agora exibe card de atendimento presencial/digital + Google Maps.
- **Sucesso só após backend:** ⚠️ | Crítico | `LEAD_API_URL` vazio (`''`) em `config.ts`. *Correção:* configurar `VITE_LEAD_API_URL`.

### D. Chamadas para ação
- **WhatsApp configurado:** ❌ | Crítico | `WHATSAPP_NUMBER` em `config.ts` ainda está com número de exemplo (`5511999999999`). *Correção:* substituir pelo número oficial.
- **Barra fixa no mobile:** ✅ | — | `MobileCtaBar.tsx` e `WhatsAppFloat.tsx` ativos.

### E. Estrutura e persuasão
- **Ordem lógica e objeções:** ✅ | — | Hero (com formulário) → TrustBar → Quem somos → Especialidades → Como funciona → FAQ → Contato (Localização/Maps) → Rodapé.

### F. Copy e palavras-chave
- **Linguagem clara:** ✅ | — | Copy objetiva para Direito Previdenciário, Civil e Família.

### G. Confiança e conformidade
- **Conformidade OAB:** ✅ | — | Removido `"Não cobramos consulta"` de `HERO_TRUST_BADGES` em `config.ts`.
- **Identificação e registro:** ⚠️ | Alto | Confirmar se CNPJ, OAB, telefone e e-mail em `config.ts` são os definitivos.
- **Política de privacidade:** ✅ | — | `PrivacyPage.tsx` e consentimento LGPD ativos.

### H. UX, UI e acessibilidade
- **Responsividade e contraste:** ✅ | — | Lighthouse Acessibilidade: **92**.

### I. SEO
- **Meta tags e Canonical:** ✅ | — | `canonicalUrl: 'https://adv2.upndata.workers.dev/'` em `config.ts` e `<link rel="canonical">` em `index.html`. Lighthouse SEO: **100**.

### J. Performance (Lighthouse Mobile em `https://adv2.upndata.workers.dev/`)
- **LCP e CLS:** ✅ | — | LCP: **2.3 s** (≤ 2,5 s) | CLS: **0.061** (≤ 0,1).
- **Performance / TBT:** ⚠️ | Médio | Performance: **60** | TBT: **3,640 ms** (queda de 710 ms após `React.lazy` e desativação de `formEffects`, mas ainda acima do ideal em emulação mobile 4×).
- **Build de produção:** ✅ | — | `pnpm run build` sem erros.

### K. Rastreamento
- **Eventos e UTMs:** ✅ | — | `tracking.ts` e `leads.ts`.
- **IDs de Analytics/Pixels:** ⚠️ | Alto | Configurar `VITE_GA4_ID`, `VITE_GTM_ID`, `VITE_META_PIXEL_ID` e `VITE_GADS_ID`.

### L. LGPD
- **Coleta mínima e sem segredos:** ✅ | — | Nenhuma chave privada exposta no frontend.

### M. Operação do lead
- **Destino e SLA:** 🔍 | Alto | Depende da configuração da API central (`VITE_LEAD_API_URL`) e definição de SLA.

---

## 3. Top Prioridades Restantes
1. **[Crítico]** Substituir `WHATSAPP_NUMBER` (`5511999999999`) pelo número real em `src/config.ts`.
2. **[Crítico]** Configurar `VITE_LEAD_API_URL` para gravação real dos leads.
3. **[Alto]** Configurar `VITE_GA4_ID` / `VITE_META_PIXEL_ID` / `VITE_GADS_ID`.
4. **[Alto]** Confirmar dados reais de CNPJ, OAB, telefone e e-mail em `src/config.ts`.
5. **[Médio]** Avaliar redução adicional de TBT (ex.: pré-renderização estática ou redução de JS inicial) se desejar Performance ≥ 90 no mobile.

---

## 4. Pendências que dependem de você
- Número oficial do **WhatsApp** (`WHATSAPP_NUMBER`).
- **URL da API central de leads** (`VITE_LEAD_API_URL`).
- **IDs de rastreamento** (`GA4`, `GTM`, `Meta Pixel`, `Google Ads`).
