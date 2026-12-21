# AUDITORIA DE CONVERSÃO (CRO) — `template-adv-v2`

**Data:** 2026-12-20  
**Projeto:** `Advocacia Cardoso e Associados` (`template-adv-v2`)  
**Segmento / Normas:** Advocacia Previdenciária e Civil (OAB Provimento 205/2021)  
**Objetivo comercial:** Captação de leads qualificados via WhatsApp e formulário nativo  

---

## 1. Resumo Executivo

| Bloco | Adequados | Status Geral |
| :--- | :---: | :--- |
| A. Mensagem e oferta | 100% | ✅ Adequado |
| B. Primeira dobra | 80% | ⚠️ Ajustar (formulário na seção Contato) |
| C. Captação de leads | 83% | ⚠️ Ajustar (`LEAD_API_URL` pendente) |
| D. Chamadas para ação | 75% | ⚠️ Ajustar (`WHATSAPP_NUMBER` de exemplo) |
| E. Estrutura e persuasão | 100% | ✅ Adequado |
| F. Copy e palavras-chave | 100% | ✅ Adequado |
| G. Confiança e conformidade | 75% | ⚠️ Ajustar (conferir dados reais OAB/CNPJ) |
| H. UX, UI e acessibilidade | 100% | ✅ Adequado |
| I. SEO | 80% | ⚠️ Ajustar (conferir canonical/domínio) |
| J. Performance | 67% | 🔍 Requer medição em produção (Lighthouse) |
| K. Rastreamento | 80% | ⚠️ Ajustar (IDs de GA4/GTM/Pixel) |
| L. LGPD | 100% | ✅ Adequado |
| M. Operação do lead | 33% | 🔍 Requer dados externos (SLA/API) |

**Visão geral:** A landing page `template-adv-v2` possui estrutura completa de conversão (Hero, TrustBar, Quem somos, Especialidades, Recomendações, Como funciona, FAQ, Contato com `LeadForm` e Rodapé), boa legibilidade e build de produção funcional. Para entrada em campanha, é necessário substituir o `WHATSAPP_NUMBER` de exemplo (`5511999999999`), configurar a URL da API central (`VITE_LEAD_API_URL`) e validar os IDs de rastreamento.

---

## 2. Checklist Completo por Bloco

### A. Mensagem e oferta
- **Message match:** ✅ | — | `Hero.tsx` + `config.ts` (`HERO_TITLE`: "Advocacia Previdenciária e Civil em São Paulo").
- **Oferta e caminho prioritário:** ✅ | — | CTA principal para WhatsApp no Hero (`Falar com Especialista`) e botão secundário para `#contato` (`Solicitar Análise`).
- **Clareza em 5 segundos:** ✅ | — | Título, subtítulo e badges explicam atuação, público e região (Zona Oeste de SP).
- **Benefícios concretos:** ✅ | — | `HERO_TRUST_BADGES` e `TRUST_BAR_ITEMS` destacam sigilo, análise documental e agilidade.

### B. Primeira dobra
- **H1 comercial + subtítulo:** ✅ | — | `Hero.tsx` renderiza `<h1>` único com `HERO_TITLE` e `HERO_SUBTITLE`.
- **CTA visível sem rolar:** ✅ | — | Botão `Falar com Especialista` e `Solicitar Análise` visíveis acima da dobra.
- **Formulário na primeira dobra:** ⚠️ | Médio | O formulário (`LeadForm.tsx`) está na seção `#contato` (`OptionalSections.tsx`), não na primeira dobra.
- **Imagem relevante:** ✅ | — | `HERO_IMAGE` com `fetchPriority="high"` e dimensões `1600x1067`.

### C. Captação de leads
- **Campos mínimos e validação:** ✅ | — | `LeadForm.tsx` valida campos obrigatórios, telefone BR, e-mail e honeypot anti-spam.
- **Sucesso só após backend:** ⚠️ | Crítico | `LEAD_API_URL` está vazio (`''`) em `config.ts`. Sem backend configurado, o lead não é gravado remotamente.

### D. Chamadas para ação
- **CTA principal único e contraste:** ✅ | — | `Hero.tsx` usa `readableOn(theme.accent)` para garantir contraste no botão.
- **WhatsApp configurado:** ❌ | Crítico | `WHATSAPP_NUMBER` em `config.ts` está com número de exemplo (`5511999999999`). *Correção:* substituir pelo número oficial.
- **Barra fixa no mobile:** ✅ | — | `MobileCtaBar.tsx` e `WhatsAppFloat.tsx` ativos.

### E. Estrutura e persuasão
- **Ordem lógica e objeções:** ✅ | — | Seções cobrem proposta de valor, confiança, especialidades, como funciona, FAQ e contato.

### F. Copy e palavras-chave
- **Linguagem clara:** ✅ | — | Copy objetiva para Direito Previdenciário, Civil e Família.

### G. Confiança e conformidade
- **Identificação e registro:** ⚠️ | Alto | Verificar se `BRAND_LEGAL_NAME`, CNPJ, endereço e registro OAB em `config.ts` são os definitivos do escritório.
- **Conformidade OAB:** ⚠️ | Médio | `HERO_TRUST_BADGES` contém `"Não cobramos consulta"` — revisar à luz do Provimento 205/2021 da OAB para evitar interpretação de captação por gratuidade.
- **Política de privacidade:** ✅ | — | `PrivacyPage.tsx` e consentimento LGPD no `LeadForm.tsx`.

### H. UX, UI e acessibilidade
- **Responsividade e contraste:** ✅ | — | Ajustes aplicados em `theme-tradicional.ts`, `Hero.tsx` e `OptionalSections.tsx` (`#contato`).

### I. SEO
- **Meta tags e estrutura:** ✅ | — | Configurados em `index.html` e `config.ts`.
- **Canonical:** ⚠️ | Médio | Verificar preenchimento de `canonicalUrl` após publicação no domínio definitivo.

### J. Performance
- **Core Web Vitals:** 🔍 | Médio | Não medido em produção (rodar Lighthouse mobile após deploy).
- **Build de produção:** ✅ | — | `pnpm run build` executado para validação.

### K. Rastreamento
- **Eventos padrão e UTMs:** ✅ | — | `tracking.ts` e `leads.ts` implementam eventos e captura de UTMs.
- **IDs de Analytics/Pixels:** ⚠️ | Alto | Conferir preenchimento de `VITE_GA4_ID`, `VITE_GTM_ID`, `VITE_META_PIXEL_ID` e `VITE_GADS_ID` antes da campanha.

### L. LGPD
- **Coleta mínima e sem segredos:** ✅ | — | Nenhuma chave privada exposta no frontend.

### M. Operação do lead
- **Destino e SLA:** 🔍 | Alto | Depende da configuração da API central (`VITE_LEAD_API_URL`) e definição de SLA de atendimento.

---

## 3. Top 10 Prioridades

1. **[Crítico]** Substituir `WHATSAPP_NUMBER` (`5511999999999`) pelo número real em `src/config.ts`.
2. **[Crítico]** Configurar `VITE_LEAD_API_URL` para gravação real dos leads.
3. **[Alto]** Configurar `VITE_GA4_ID` e/ou `VITE_META_PIXEL_ID` / `VITE_GADS_ID`.
4. **[Alto]** Validar dados reais de CNPJ, OAB, telefone, e-mail e endereço em `src/config.ts`.
5. **[Médio]** Revisar o badge `"Não cobramos consulta"` em `HERO_TRUST_BADGES` conforme OAB Provimento 205/2021.
6. **[Médio]** Preencher `canonicalUrl` após definir o domínio.
7. **[Médio]** Rodar Lighthouse mobile após deploy no Cloudflare Pages.
8. **[Baixo]** Testar envio real do formulário em produção e validar `lead_created`.
9. **[Baixo]** Definir SLA de resposta no WhatsApp.
10. **[Baixo]** Padronizar cores de `#contato` no `OptionalSections.tsx` via variáveis de tema caso vá alternar temas futuramente.

---

## 4. Ajustes Rápidos (< 30 minutos)
- Trocar `WHATSAPP_NUMBER` em `src/config.ts`.
- Revisar `"Não cobramos consulta"` em `HERO_TRUST_BADGES`.
- Configurar `VITE_LEAD_API_URL` e `VITE_GA4_ID` no ambiente de deploy.

---

## 5. Hipóteses de Teste A/B
1. **Formulário na primeira dobra vs. `#contato`:** Medir taxa de conversão (`lead_created / sessões`).
2. **CTA `"Falar com Especialista"` vs. `"Solicitar Orientação Jurídica"`:** Medir CTR (`whatsapp_click`).
3. **Tema escuro (`institucional`) vs. tema claro (`tradicional`):** Medir taxa de conversão e tempo na página.

---

## 6. Pendências que dependem de você
- Número oficial do **WhatsApp** (`WHATSAPP_NUMBER`).
- **URL da API central de leads** (`VITE_LEAD_API_URL`).
- **IDs de rastreamento** (`GA4`, `GTM`, `Meta Pixel`, `Google Ads`) e **domínio definitivo**.
