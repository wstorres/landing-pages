# AUDITORIA DE CONVERSÃO (CRO) — `template-adv-05`

**Data:** 2026-12-20  
**Projeto:** `Advogado Trabalhista ME` (`template-adv-05`)  
**Segmento / Normas:** Advocacia Trabalhista (OAB Provimento 205/2021)  
**Objetivo comercial:** Captação de leads qualificados via WhatsApp e formulário nativo  

---

## 1. Resumo Executivo

| Bloco | Adequados | Status Geral |
| :--- | :---: | :--- |
| A. Mensagem e oferta | 100% | ✅ Adequado |
| B. Primeira dobra | 75% | ⚠️ Ajustar (formulário na 2ª dobra/contato) |
| C. Captação de leads | 83% | ⚠️ Ajustar (API central pendente) |
| D. Chamadas para ação | 75% | ⚠️ Ajustar (WHATSAPP_NUMBER vazio) |
| E. Estrutura e persuasão | 100% | ✅ Adequado |
| F. Copy e palavras-chave | 100% | ✅ Adequado |
| G. Confiança e conformidade | 60% | ⚠️ Ajustar (dados OAB/contato pendentes) |
| H. UX, UI e acessibilidade | 100% | ✅ Adequado |
| I. SEO | 80% | ⚠️ Ajustar (canonicalUrl pendente) |
| J. Performance | 67% | 🔍 Requer medição em produção (Lighthouse) |
| K. Rastreamento | 80% | ⚠️ Ajustar (IDs de GA4/GTM/Pixel vazios) |
| L. LGPD | 100% | ✅ Adequado |
| M. Operação do lead | 33% | 🔍 Requer dados externos (SLA/API) |

**Visão geral:** A landing page `template-adv-05` reproduz fielmente o layout da referência (`paulogoulart.com.br`), possui hierarquia tipográfica clara (`Lora` + `Inter`), build de produção limpo (`pnpm run build` sem erros) e conformidade com a OAB e LGPD. Entretanto, **não está pronta para campanha** devido a pendências críticas de operação: `WHATSAPP_NUMBER` vazio, `VITE_LEAD_API_URL` pendente e dados cadastrais (OAB/SP, telefone, e-mail) ainda não preenchidos.

---

## 2. Checklist Completo por Bloco

### A. Mensagem e oferta
- **Message match:** ✅ | — | `Hero.tsx` + `config.ts` (`HERO_TITLE`: "Advogado Trabalhista em São Paulo e Campinas").
- **Oferta e caminho prioritário:** ✅ | — | CTA principal para WhatsApp no Hero e formulário nativo em `#contato`.
- **Clareza em 5 segundos:** ✅ | — | Título, subtítulo e CTA deixam claro o serviço, público e próximo passo.
- **Benefícios concretos:** ✅ | — | `servicesSection` e `aboutSection` detalham verbas rescisórias, horas extras e análise documental.
- **Diferencial e público-alvo:** ✅ | — | `differentialsSection` foca em sigilo, análise documental e atuação para trabalhadores.

### B. Primeira dobra
- **H1 comercial + subtítulo:** ✅ | — | `Hero.tsx` usa `<h1>` único com `clamp(2.25rem, 4.5vw, 3.75rem)` e `HERO_SUBTITLE`.
- **CTA visível sem rolar:** ✅ | — | Botão `Falar com Advogado` e link `Solicitar Análise →` visíveis acima da dobra.
- **Formulário na primeira dobra:** ⚠️ | Médio | `Hero.tsx` segue o layout da referência (retrato à direita); formulário está em `#contato` (`OptionalSections.tsx`). *Sugestão:* testar versão com formulário na primeira dobra caso a taxa de conversão do `#contato` seja baixa.
- **Imagem relevante:** ✅ | — | `HERO_IMAGE` com `fetchPriority="high"` e dimensões explícitas.

### C. Captação de leads
- **Campos mínimos:** ✅ | — | `formConfig.fields` em `config.ts` (nome, telefone, email opcional, situacao).
- **Máscara e autocomplete:** ✅ | — | `LeadForm.tsx` aplica máscara BR de telefone e validação por campo.
- **Botão específico + aviso:** ✅ | — | `submitText: 'Solicitar análise do caso'` e `securityNote` LGPD.
- **Erros claros após interação:** ✅ | — | `LeadForm.tsx` valida no `onSubmit` e exibe erros por campo sem `alert()`.
- **Sucesso só após backend:** ⚠️ | Crítico | `LEAD_API_URL` está vazio (`config.ts`). Sem backend configurado, o envio real não grava o lead. *Correção:* configurar `VITE_LEAD_API_URL`.
- **Anti-spam e dados sensíveis:** ✅ | — | Honeypot ativo em `LeadForm.tsx`; sem coleta de CPF.

### D. Chamadas para ação
- **CTA principal único e contraste:** ✅ | — | Botão verde `#16843F` com texto branco (`#FFFFFF`).
- **CTA repetido na página:** ✅ | — | Presente no `Header`, `Hero`, cards de `ServicesSection` (`Saiba mais →`), `ContactSection` e `WhatsAppFloat`.
- **WhatsApp com mensagem pré-preenchida:** ❌ | Crítico | `WHATSAPP_NUMBER` está vazio (`''`) em `config.ts`. *Correção:* preencher com DDI+DDD+número.
- **Barra fixa no mobile:** ✅ | — | `MobileCtaBar.tsx` e `WhatsAppFloat.tsx` ativos.

### E. Estrutura e persuasão
- **Ordem lógica das seções:** ✅ | — | Hero → Quem somos → Diferenciais → Áreas de atuação → Como funciona → Dúvidas → Contato → Rodapé.
- **Problemas específicos:** ✅ | — | Demissão, horas extras, trabalho sem registro, rescisão indireta e assédio moral.
- **Objeções tratadas:** ✅ | — | FAQ responde sobre prazo (2 anos / 5 anos), trabalho sem carteira, documentos e sigilo.
- **Menu enxuto:** ✅ | — | Links internos de âncora (`#inicio`, `#quem-somos`, `#areas`, `#como-funciona`, `#duvidas`, `#contato`).

### F. Copy e palavras-chave
- **Palavras-chave naturais:** ✅ | — | "advogado trabalhista", "São Paulo", "Campinas", "verbas rescisórias", "rescisão indireta".
- **Linguagem simples:** ✅ | — | Textos diretos, sem jargão excessivo e sem pontos finais nas frases conforme regra do projeto.

### G. Confiança e conformidade
- **Identificação e registro:** ⚠️ | Crítico | `BRAND_LEGAL_NAME`, `footerConfig.cnpj`, `footerConfig.professionalReg` (`OAB/SP (Informar registro)`), `contactSection.phone` e `email` estão com placeholders. *Correção:* preencher dados reais antes de publicar.
- **Provas reais:** ✅ | — | Nenhum número, depoimento ou selo fictício (`recomendacoes.enabled: false`).
- **Conformidade OAB:** ✅ | — | Sem promessa de resultado e sem uso de "gratuidade" como captação.
- **Política de privacidade:** ✅ | — | Rota `/privacidade` (`PrivacyPage.tsx`) e `PRIVACY_CONFIG` configurados.

### H. UX, UI e acessibilidade
- **Responsividade e hierarquia:** ✅ | — | Grid responsivo (`lg:grid-cols-12`, `sm:grid-cols-2`, `lg:grid-cols-3`/`4`).
- **Contraste, foco e `prefers-reduced-motion`:** ✅ | — | `index.css` inclui `@media (prefers-reduced-motion: reduce)`; `Header` e `FaqSection` usam `aria-expanded` e `aria-label`.
- **Sem pop-ups invasivos:** ✅ | — | Apenas banner discreto de cookies quando aplicável.

### I. SEO
- **Title, description, H1 único, Open Graph:** ✅ | — | Configurados em `index.html` e `SEO` em `config.ts`.
- **Canonical:** ⚠️ | Médio | `SEO.canonicalUrl` está vazio (`''`) em `config.ts`. *Correção:* preencher após definir o domínio.

### J. Performance
- **Core Web Vitals (LCP, INP, CLS):** 🔍 | Médio | Não medido em ambiente publicado. *Como medir:* rodar Lighthouse mobile após deploy no Cloudflare Pages.
- **Imagem do Hero e fontes:** ✅ | — | `fetchPriority="high"` no Hero e `preconnect` para `fonts.googleapis.com` e `images.pexels.com` no `index.html`.
- **Build de produção:** ✅ | — | `pnpm run build` executado com sucesso (`dist/` gerado).

### K. Rastreamento
- **Eventos padrão:** ✅ | — | `tracking.ts` implementa `page_view`, `whatsapp_click`, `form_start`, `form_submit`, `lead_created`, `conversion`.
- **UTMs e origem:** ✅ | — | Capturados em `tracking.ts` e enviados via `leads.ts`.
- **IDs de Analytics/Pixels:** ⚠️ | Alto | `VITE_GA4_ID`, `VITE_GTM_ID`, `VITE_META_PIXEL_ID` e `VITE_GADS_ID` estão vazios. *Correção:* preencher no `.env` / Cloudflare Pages quando disponíveis.
- **Privacidade nos eventos:** ✅ | — | Nenhum dado pessoal enviado nos parâmetros de analytics.

### L. LGPD
- **Finalidade, base legal e coleta mínima:** ✅ | — | Definidos em `PRIVACY_CONFIG` e checkbox de consentimento em `formConfig`.
- **Segredos no frontend:** ✅ | — | Nenhuma chave privada ou `service_role` exposta.

### M. Operação do lead
- **Destino e SLA:** 🔍 | Alto | Depende da configuração da API central (`VITE_LEAD_API_URL`) e definição do tempo de resposta da equipe.
- **Indicadores:** 🔍 | Médio | Definir meta de CPL, taxa de conversão e fechamento após início da campanha.

---

## 3. Top 10 Prioridades

1. **[Crítico]** Preencher `WHATSAPP_NUMBER` em `src/config.ts` (sem ele, nenhum botão de WhatsApp funciona).
2. **[Crítico]** Configurar `VITE_LEAD_API_URL` para gravação real dos leads do formulário.
3. **[Crítico]** Preencher `BRAND_LEGAL_NAME`, `OAB/SP`, telefone, e-mail e endereço reais em `src/config.ts`.
4. **[Alto]** Configurar `VITE_GA4_ID` e/ou `VITE_META_PIXEL_ID` / `VITE_GADS_ID` para mensurar conversões.
5. **[Médio]** Preencher `SEO.canonicalUrl` quando o domínio definitivo estiver ativo.
6. **[Médio]** Rodar Lighthouse mobile após deploy no Cloudflare Pages para validar LCP ≤ 2,5s.
7. **[Médio]** Testar envio real do formulário em produção e validar evento `lead_created`.
8. **[Baixo]** Adicionar logotipo oficial em `/public` e atualizar `LOGO_PATH` / `FAVICON_PATH`.
9. **[Baixo]** Preencher redes sociais em `footerConfig.social` caso o escritório possua perfis ativos.
10. **[Baixo]** Definir SLA de atendimento no WhatsApp para leads recebidos.

---

## 4. Ajustes Rápidos (< 30 minutos)
- Atualizar `WHATSAPP_NUMBER`, `phone`, `email`, `address` e `professionalReg` em `src/config.ts`.
- Definir `VITE_LEAD_API_URL` e `VITE_GA4_ID` nas variáveis de ambiente do Cloudflare Pages.
- Preencher `SEO.canonicalUrl` em `src/config.ts`.

---

## 5. Hipóteses de Teste A/B
1. **Posição do formulário:** Manter formulário apenas em `#contato` (controle) vs. incluir formulário compacto na primeira dobra (variante) — *Métrica:* taxa de conversão de leads (`lead_created / sessões`).
2. **Texto do CTA principal:** `"Falar com Advogado"` (controle) vs. `"Analisar Meu Caso Agora"` (variante) — *Métrica:* CTR do botão principal no Hero (`whatsapp_click`).
3. **Ordem de seções:** `Diferenciais` antes de `Áreas de atuação` (controle) vs. `Áreas de atuação` logo após `Quem somos` (variante) — *Métrica:* profundidade de rolagem e cliques em `#contato`.

---

## 6. Pendências que dependem de você
- Informar número oficial do **WhatsApp** (`WHATSAPP_NUMBER`), **telefone**, **e-mail**, **endereço**, **CNPJ** e **registro OAB/SP**.
- Fornecer a **URL da API central de leads** (`VITE_LEAD_API_URL`).
- Informar os **IDs de rastreamento** (`GA4`, `GTM`, `Meta Pixel`, `Google Ads`) e o **domínio definitivo**.
