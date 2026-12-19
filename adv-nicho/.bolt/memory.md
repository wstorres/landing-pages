# Project memory

## Product intent & audience

- Projeto: "fábrica" de landing pages de alta conversão (lp-factory-v3); cada LP parametriza um template base + briefing de segmento ("criar uma vez, reutilizar em todas").
- LP atual concluída (Opção A): venda do "Landing Page Pro para Advogados" por R$ 597 (valor fixo, pagamento único), tema escuro, público advogados/escritórios, conversão via WhatsApp e formulário.
- Stack: Vite + React + TS + Tailwind (template Bolt). `.bolt/prompt` e briefing do usuário são fontes autoritativas.

## Brand personality & voice

- Tom comercial direto, sem frases genéricas; primeira dobra diz o que a empresa faz, para quem e o próximo passo.
- Proibido inventar resultados, números, depoimentos, prêmios, certificações; prova social só com elementos comprováveis (ex.: avaliações reais do Google Meu Negócio).

## Visual design & UX direction

- Seções implementadas: header fixo com menu mobile, hero (preço destacado, etiqueta vermelha, mockup MacBook em CSS com foto jurídica Pexels, frases rotativas de áreas do Direito), dor vs. solução (3 col.), cartão de transparência (aviso domínio/hospedagem), como funciona (3 passos), FAQ acordeão (ARIA), CTA final com formulário, rodapé LGPD.
- CTA verde WhatsApp na dobra + botão fixo no mobile; ancoragem de preço; linha de confiança OAB.
- UX: mobile first, revelação suave ao rolar, `prefers-reduced-motion`, foco visível, ARIA, labels, estados loading/sucesso/erro na página (sem `alert`), evitar animações excessivas e vídeo automático.
- Ícones sociais oficiais em `src/components/icons/SocialIcons.tsx`, exibidos só quando configurados.

## Decisions, constraints & rationale

- Configuração central em `src/config.ts` (`LP_ID`, `LEAD_API_URL`, `FORM_CONFIG`, `PRIVACY_CONFIG`, `WHATSAPP_NUMBER`); genéricos vão para documentação, específicos só no config da LP.
- LP_ID definido: `LP-ADV-LANDINGPAGEPRO-597-V1`, na raiz `/home/project` como projeto independente.
- Formulário: 3 campos (Nome, Área de Atuação select, WhatsApp com DDD + máscara BR), honeypot, validação amigável, bloqueio de duplicado; CPF só com justificativa; sem dados sensíveis.
- Envio: `src/lib/leads.ts` como adaptador central; inclui LP/projeto id, UTMs, referenciador, versão do formulário. Sem API central ainda: contrato documentado em `INTEGRATION-CONTRACT.md`, sem sucesso falso — após envio, avisa que o contato não foi gravado e oferece WhatsApp com mensagem pronta montada pelo formulário.
- LGPD: campos mínimos, base legal, nunca dados pessoais em URLs/UTMs/logs/erros.
- Env: apenas variáveis públicas (`VITE_LP_ID`, `VITE_LEAD_API_URL`, tracking); `.env` no `.gitignore`; publicação alvo Cloudflare Pages Free.
- Módulos `02-modulo-seo.md` e `03-modulo-remarketing.md` inexistentes no ambiente — registrados como pendentes. Aplicado SEO básico próprio: título/descrição PT-BR, OG, dados estruturados, `robots.txt`, `sitemap.xml`; tracking só injeta scripts quando IDs públicos são preenchidos no config.
- Guia de configuração/publicação em `GUIA-DE-CONFIGURACAO.md`.
- Build/verificação: script `check` não existe no template — lint e typecheck separados; build de produção passou sem erros. Sem resíduos de template, sem alterar projetos de terceiros, sem credenciais no frontend.

## Open questions & assumptions

- Bloqueio resolvido: usuário escolheu Opção A (template Bolt como base técnica + briefing como única referência); LP construída e build OK.
- Pendências para o usuário preencher em `src/config.ts`: número real do WhatsApp, razão social, CNPJ, e-mail, endereço, redes sociais; e `LEAD_API_URL` quando o servidor central existir.
- Módulos SEO/remarketing continuam pendentes até serem fornecidos.
- Assumido: recomendação de teste em mobile e dos botões de WhatsApp após configuração do número real.