# AUDITORIA DE CONVERSÃO (CRO) — `transporte-blog` (Rota-Log Transportes)

**Data:** 2026-12-21  
**Projeto:** `transporte-blog` (`F:\vibe-coding\Landing-page\transporte-blog`)  
**Build:** `pnpm run build` executado com sucesso (`dist/assets/index-DwXIF6RV.css` 20.94 kB, `dist/assets/index-BS_HSqTM.js` 177.79 kB).  
**Verificação em navegador (375px / 1440px / Lighthouse):** Não executada nesta sessão porque o Chrome DevTools (`DevToolsActivePort`) não estava disponível; itens dependentes de medição em tempo real estão marcados como `🔍 Requer dados ou verificação`.

---

## 1. Resumo Executivo

| Bloco | Adequado (✅) | Ajustar (⚠️) | Ausente (❌) | Requer Verificação (🔍) | N/A | % Adequado |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **A. Mensagem e oferta** | 4 | 1 | 0 | 0 | 0 | 80% |
| **B. Primeira dobra** | 4 | 0 | 0 | 0 | 0 | 100% |
| **C. Captação de leads** | 5 | 1 | 0 | 0 | 0 | 83% |
| **D. Chamadas para ação** | 2 | 2 | 0 | 0 | 0 | 50% |
| **E. Estrutura e persuasão** | 4 | 0 | 0 | 0 | 0 | 100% |
| **F. Copy e palavras-chave** | 2 | 0 | 0 | 0 | 0 | 100% |
| **G. Confiança e conformidade** | 2 | 2 | 0 | 0 | 0 | 50% |
| **H. UX, UI e acessibilidade** | 2 | 0 | 0 | 1 | 0 | 67% |
| **I. SEO (condicional)** | 1 | 2 | 0 | 0 | 0 | 33% |
| **J. Performance** | 1 | 0 | 0 | 2 | 0 | 33% |
| **K. Rastreamento** | 1 | 2 | 1 | 1 | 0 | 20% |
| **L. LGPD** | 2 | 1 | 0 | 0 | 0 | 67% |
| **M. Operação do lead e prontidão** | 0 | 0 | 0 | 3 | 0 | 0% |

**Visão geral:**  
A landing page possui estrutura sólida de primeira dobra, formulário enxuto e build limpo, porém **não está aprovada para campanha** devido a **itens Críticos abertos**: o número de WhatsApp em `src/config.ts` (`WHATSAPP_NUMBER = '55992611609'`) está sem o DDD `11`, quebrando o redirecionamento de todos os CTAs e do formulário; há conflito geográfico severo entre `briefing.md` / `index.html` (Zona Oeste, Av. Paulista) e `src/config.ts` (Zona Norte, Freguesia do Ó); e o rastreamento de eventos (`trackEvent`) não envia eventos para o `window.dataLayer` do GTM configurado no `index.html`.

---

## 2. Checklist Completo por Bloco

### A. Mensagem e oferta
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Título e conteúdo coerentes com a palavra-chave/anúncio (message match) | ⚠️ Ajustar | **Crítico** | `briefing.md` e `index.html` (`<title>`, `description`, JSON-LD) citam **Zona Oeste de SP** e **Av. Paulista, 100**; já `src/config.ts` (`HERO_TITLE`, `BRAND_CITY`, `HERO_SUBTITLE`, `faqSection`) cita **Zona Norte de SP** e **Rua João da Nova, 115 - Freg Ó**. | Alinhar `src/config.ts` e `index.html` com o `briefing.md` (ou atualizar o `briefing.md` se a operação mudou para a Zona Norte). |
| Existe uma oferta principal e um caminho de conversão prioritário | ✅ Adequado | — | `src/config.ts` (`formConfig.title = 'Solicite sua cotação'`) e `Hero.tsx` posicionam a cotação rápida como oferta única. | — |
| Em 5 segundos, visitante novo entende o que é, para quem é e próximo passo | ✅ Adequado | — | `Hero.tsx`: H1 (`Fretes e Transporte na Zona Norte de SP`), subtítulo explicando veículos de pequeno porte para PF/PJ e formulário à direita. | — |
| Benefícios concretos, não só características | ✅ Adequado | — | `HERO_TRUST_BADGES` e `TRUST_BAR_ITEMS` destacam agilidade no trânsito, pontualidade na coleta e cuidado com a carga. | — |
| Diferencial comprovável e público-alvo correto | ✅ Adequado | — | Foco claro em veículos de pequeno porte (até 500 kg no FAQ) para PF e PJ/e-commerce. | — |

### B. Primeira dobra
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| H1 comercial com palavra-chave principal e subtítulo com benefício | ✅ Adequado | — | `Hero.tsx` L58-L61: `<h1>` com `HERO_TITLE` e `<p>` com `HERO_SUBTITLE`. | — |
| CTA visível sem rolar (desktop e mobile) | ✅ Adequado | — | `Hero.tsx` inclui `LeadForm` na dobra e `MobileCtaBar` fixo no mobile (`mobileBarConfig.enabled = true`). | — |
| Formulário visível na primeira dobra (desktop) e acessível em 1 toque (mobile) | ✅ Adequado | — | `Hero.tsx` L98-L100 (`lg:col-span-5` com `<LeadForm />`). | — |
| Imagem relevante ao serviço, sem texto longo | ✅ Adequado | — | `HERO_IMAGE` (Pexels 4391470) com overlay degradê (`overlayOpacity = 0.65`). | — |

### C. Captação de leads
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Campos mínimos (nome e WhatsApp obrigatórios, e-mail opcional, serviço) | ✅ Adequado | — | `src/config.ts` (`formConfig.fields`): `nome` (req), `telefone` (req), `email` (opt), `situacao` (req). | — |
| Máscara de telefone, `inputmode` e `autocomplete` | ✅ Adequado | — | `LeadForm.tsx` L9-L15 implementa `maskPhone`. | — |
| Botão com ação específica e aviso pós-envio | ✅ Adequado | — | `submitText: 'Solicitar cotação pelo WhatsApp'` e `subtitle: 'Preencha em 30 segundos. Retornamos pelo WhatsApp.'`. | — |
| Erros claros mostrados após interação | ✅ Adequado | — | `LeadForm.tsx` L91-L104 valida no `handleSubmit` e exibe mensagens por campo. | — |
| Sucesso exibido só após confirmação; falha preserva dados | ⚠️ Ajustar | Médio | No modo `whatsapp` (`LeadForm.tsx` L112-L118), `setSubmitted(true)` ocorre imediatamente ao chamar `window.open`. Se `leadDestination.type` mudar para `centralApi`, `src/lib/leads.ts` L36 envia `project: 'engenharia-led'` hardcoded. | Corrigir `project: LP_ID` em `src/lib/leads.ts`. |
| Proteção contra envio duplicado e spam (honeypot) | ✅ Adequado | — | `LeadForm.tsx` L92-L93 verifica `honeypot` e `submitting`. | — |

### D. Chamadas para ação
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| CTA principal único, verbo específico, contraste adequado | ✅ Adequado | — | `submitText: 'Solicitar cotação pelo WhatsApp'` com `theme.button = '#059669'`. | — |
| CTA repetido após benefícios, FAQ e fim da página | ⚠️ Ajustar | Médio | `App.tsx` renderiza `Hero`, `TrustBar`, `AboutSection`, `HowItWorksSection`, `FaqSection`, `ContactSection` sem botões de CTA intermediários entre seções no desktop. | Adicionar CTA secundário após `HowItWorksSection` e `FaqSection` apontando para `#formulario-lead` ou WhatsApp. |
| WhatsApp como canal alternativo com mensagem pré-preenchida | ⚠️ Ajustar | **Crítico** | `src/config.ts` L15: `WHATSAPP_NUMBER = '55992611609'` (falta o DDD `11`). Já `contactSection.phone` é `(11) 99261-1609` e `index.html` usa `+5511992611609`. | Corrigir `WHATSAPP_NUMBER` para `'5511992611609'`. |
| Barra/botão fixo no mobile; áreas de toque >= 44px | ✅ Adequado | — | `MobileCtaBar` e `WhatsAppFloat` habilitados em `src/config.ts`. | — |

### E. Estrutura e persuasão
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Ordem lógica das seções | ✅ Adequado | — | `App.tsx`: Hero + Formulário → TrustBar → Quem somos → Como funciona → FAQ → Contato → Footer. | — |
| Situações/problemas específicos | ✅ Adequado | — | `HERO_ROTATING_PHRASES` e `formConfig.fields[3].options` detalham e-commerce, lojas, escritórios e PF. | — |
| Objeções tratadas (região, tipo de carga, recorrência, cotação) | ✅ Adequado | — | `faqSection.items` em `src/config.ts` L232-L253. | — |
| Menu enxuto sem links de fuga | ✅ Adequado | — | `headerConfig.menuItems` contém apenas âncoras internas (`inicio`, `quem-somos`, `como-funciona`, `duvidas`, `contato`). | — |

### F. Copy e palavras-chave
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Palavra-chave principal e secundárias naturais | ✅ Adequado | — | "Fretes e Transporte", "coleta e entrega de volumes", "veículos de pequeno porte". | — |
| Linguagem simples e títulos orientados a valor | ✅ Adequado | — | Copy direta, sem jargões técnicos desnecessários. | — |

### G. Confiança e conformidade
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Identificação do responsável, CNPJ, contato e endereço | ⚠️ Ajustar | Alto | `footerConfig.cnpj` está vazio (`''`) em `src/config.ts` L269. Além disso, o endereço diverge do `briefing.md`. | Preencher `footerConfig.cnpj` e unificar o endereço oficial. |
| Provas reais sem números/depoimentos inventados | ✅ Adequado | — | Nenhum depoimento ou número fictício encontrado no código. | — |
| Conformidade do segmento (transportadora) | ✅ Adequado | — | Sem promessas indevidas; limite de 500 kg informado no FAQ. | — |
| Política de privacidade e redes sociais | ⚠️ Ajustar | Baixo | `footerConfig.social` em `src/config.ts` L271-L276 aponta para URLs genéricas (`https://instagram.com/`, `https://facebook.com/`, etc.). | Remover links genéricos ou substituir pelas URLs reais da empresa. |

### H. UX, UI e acessibilidade
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Respeito a `prefers-reduced-motion` | ✅ Adequado | — | `Hero.tsx` L20 verifica `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. | — |
| Alt text da imagem do Hero | ✅ Adequado | — | `Hero.tsx` L37 possui `alt="Atendimento especializado"` (pode ser mais descritivo, ex.: "Entrega de volumes em veículo utilitário"). | — |
| Contraste 4,5:1, foco visível no teclado e responsividade 375px/1440px | 🔍 Requer verificação | — | Chrome DevTools não estava conectado para inspeção visual e teste de Tab. | Abrir em `localhost:4173` no Chrome, testar Tab em todos os controles e rodar Lighthouse Accessibility. |

### I. SEO (condicional — página configurada como orgânica: `index, follow`)
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| `robots` e `canonical` | ✅ Adequado | — | `index.html` L16-L17: `index, follow` e canonical `https://rotalog.upndata.workers.dev/`. | — |
| Coerência entre `index.html` e `src/config.ts` | ⚠️ Ajustar | Alto | `index.html` otimizado para **Zona Oeste**; `src/config.ts` (`SEO` e conteúdo) para **Zona Norte**. | Unificar região em `index.html` e `src/config.ts`. |
| Meta `google-site-verification` | ⚠️ Ajustar | Médio | `index.html` L12 contém placeholder truncado: `content="NiirQBgqf3JoJHeuoxZf-r55jOMOsl..."`. | Inserir o token completo do Google Search Console ou remover se já verificado por DNS. |

### J. Performance
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Imagem do hero priorizada | ✅ Adequado | — | `Hero.tsx` L38 usa `fetchPriority="high"` e `index.html` faz `preconnect` para `images.pexels.com`. | — |
| LCP <= 2,5s, INP <= 200ms, CLS <= 0,1 (mobile) | 🔍 Requer verificação | — | Sem Lighthouse ativo nesta sessão. | Rodar Lighthouse Mobile na URL publicada (`https://rotalog.upndata.workers.dev/`). |
| Teste em múltiplos navegadores | 🔍 Requer verificação | — | Não executado. | Testar envio do formulário no Chrome, Safari (iOS) e Edge. |

### K. Rastreamento
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Eventos: `page_view`, `cta_click`, `whatsapp_click`, `form_start`, `form_submit`, `lead_created`, `conversion` | ❌ Ausente | **Crítico** | `index.html` carrega GTM (`GTM-K3598NJN`), mas `src/lib/tracking.ts` só dispara `window.gtag` (se `VITE_GA4_ID` existir) e `window.fbq` (se `VITE_META_PIXEL_ID` existir). **Não há `window.dataLayer.push({ event: eventName, ... })`**, portanto o GTM não recebe os eventos customizados. | Adicionar `window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: eventName, ...safePayload });` em `trackEvent`. |
| UTMs e `gclid` mantidos até o envio | ⚠️ Ajustar | Alto | `src/lib/leads.ts` L12-L21 captura apenas `utm_*`, **não captura `gclid`**. Além disso, no modo `whatsapp` atual, as UTMs não são registradas. | Incluir `gclid` em `getUtmParams()` e considerar envio paralelo para API/planilha. |
| `lead_created` disparado só após confirmação | ⚠️ Ajustar | Médio | `LeadForm.tsx` L114-L115 dispara `lead_created` e `conversion` ao abrir o link do WhatsApp (intenção de envio, não confirmação). | Documentar como conversão de clique/intenção no WhatsApp ou integrar API central. |
| Nenhum dado pessoal (PII) em URLs, UTMs ou eventos | ✅ Adequado | — | `trackEvent` envia apenas `lp_id` e metadados sem PII. | — |
| Conferência ao vivo no `dataLayer` | 🔍 Requer verificação | — | Requer navegador com GTM Preview / Console. | Validar no Tag Assistant após corrigir `src/lib/tracking.ts`. |

### L. LGPD
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Finalidade, base legal e coleta mínima | ✅ Adequado | — | `PRIVACY_CONFIG` e `formConfig.securityNote` visíveis. | — |
| Nenhum segredo ou chave privada no frontend | ✅ Adequado | — | Apenas IDs públicos (`VITE_GA4_ID`, `VITE_GTM_ID`, `GTM-K3598NJN`). | — |
| Consentimento explícito (`requireConsent`) | ⚠️ Ajustar | Baixo | `formConfig.requireConsent = false` em `src/config.ts` L112. | Avaliar se o jurídico exige checkbox ativo antes do envio. |

### M. Operação do lead e prontidão para otimizar
| Item | Status | Severidade | Evidência | Correção sugerida |
| :--- | :---: | :---: | :--- | :--- |
| Destino do lead, notificação e SLA de resposta | 🔍 Requer dados | — | Leads vão direto para o WhatsApp; não há SLA documentado no `briefing.md`. | Definir SLA de resposta (ex.: até 5 min em horário comercial). |
| Linha de base de métricas e capacidade de teste A/B | 🔍 Requer dados | — | Sem dados históricos de campanha no repositório. | Registrar baseline após 7 dias de tráfego. |
| Indicadores definidos (CTR, taxa de conversão, CPL, CAC) | 🔍 Requer dados | — | Dependem de dados de mídia paga e CRM. | Configurar metas no GA4/GTM e acompanhar semanalmente. |

---

## 3. Top 10 Prioridades (Impacto x Esforço)

1. **[Crítico | 5 min]** Corrigir `WHATSAPP_NUMBER` em `src/config.ts` de `'55992611609'` para `'5511992611609'`.
2. **[Crítico | 15 min]** Alinhar região e endereço entre `briefing.md`, `index.html` e `src/config.ts` (Zona Oeste / Av. Paulista vs. Zona Norte / Freguesia do Ó).
3. **[Crítico | 15 min]** Atualizar `src/lib/tracking.ts` para fazer `window.dataLayer.push({ event: eventName, ...safePayload })` para o GTM.
4. **[Alto | 10 min]** Preencher `footerConfig.cnpj` em `src/config.ts` para aumentar confiança comercial.
5. **[Alto | 10 min]** Adicionar captura de `gclid` em `src/lib/leads.ts` (`getUtmParams`).
6. **[Médio | 5 min]** Corrigir `project: 'engenharia-led'` para `project: LP_ID` em `src/lib/leads.ts`.
7. **[Médio | 15 min]** Adicionar CTAs intermediários após `HowItWorksSection` e `FaqSection`.
8. **[Médio | 5 min]** Corrigir ou remover o placeholder truncado de `google-site-verification` no `index.html`.
9. **[Baixo | 5 min]** Remover ou atualizar os links genéricos de redes sociais em `footerConfig.social`.
10. **[Verificação | 15 min]** Rodar Lighthouse Mobile e testar fluxo completo + `dataLayer` no Chrome DevTools.

---

## 4. Ajustes Rápidos (< 30 minutos cada)
- Trocar `WHATSAPP_NUMBER` para `'5511992611609'` (`src/config.ts`).
- Adicionar `window.dataLayer.push` em `src/lib/tracking.ts`.
- Corrigir `project: LP_ID` e adicionar `gclid` em `src/lib/leads.ts`.
- Preencher `footerConfig.cnpj` e limpar `footerConfig.social` (`src/config.ts`).

---

## 5. Hipóteses de Teste A/B
1. **Região no H1:** Testar H1 focado no bairro/zona específico ("Fretes na Zona Oeste de SP") vs. "Fretes Rápidos em São Paulo" — *Métrica de sucesso:* Taxa de conversão do formulário (`lead_created` / sessões).
2. **CTA do formulário:** Testar `"Solicitar cotação pelo WhatsApp"` vs. `"Calcular frete agora"` — *Métrica de sucesso:* `form_submit` / `form_start`.
3. **Campo de serviço:** Testar `<select>` atual vs. botões de seleção rápida (PF vs. Empresa) — *Métrica de sucesso:* Taxa de conclusão do formulário.

---

## 6. Pendências que dependem de dados ou decisão sua
1. Confirmar qual é a operação oficial: **Zona Oeste (Av. Paulista, 100, 09h–17h)** conforme `briefing.md` e `index.html`, ou **Zona Norte (Rua João da Nova, 115, 08h–18h)** conforme `src/config.ts`.
2. Informar o **CNPJ** oficial da Rota-Log Transportes e as URLs reais das redes sociais (se houver).
3. Definir o **SLA de atendimento** no WhatsApp e confirmar se o checkbox de consentimento LGPD (`requireConsent`) deve ser ativado.
