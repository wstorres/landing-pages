# Briefing — Landing Page Pro para Advogados

## ID do projeto
`LP-ADV-LANDINGPAGEPRO-597-V1` (LP_ID: `lp-adv-landingpagepro-597-v1`)

## Segmento
Advogados e escritórios de advocacia (segmento regulado — normas da OAB).

## Objetivo comercial
Vender o serviço "Landing Page Pro" por **R$ 597 (valor fixo, pagamento único)**,
captando leads pelo WhatsApp ou formulário curto.

## Referências
- `TEMPLATE_TECNICO`: inexistente no ambiente. Base técnica = template Bolt (Vite + React + TS + Tailwind), conforme Opção A autorizada pelo usuário.
- `REFERENCIA_VISUAL`: modo `nenhuma` — o briefing escrito é a única referência de layout e conteúdo.
- Módulos `02-modulo-seo.md` e `03-modulo-remarketing.md` de `./prompt/lp-factory-v3/`: **não existem no ambiente** — pendentes, documentados no resumo.

## Identidade visual
- Fundo: preto/grafite `#0B0D10` e `#11161D`
- Destaque tecnológico: azul elétrico `#0095FF` / `#0EA5E9`
- Conversão/urgência: verde `#22C55E` (só em botões de ação)
- Etiqueta de preço: vermelho `#EF4444`
- Texto secundário: cinza `#9CA3AF`
- Tipografia: Inter (sans-serif), títulos brancos de alto contraste

## Seções
1. Header fixo com menu mobile e CTA WhatsApp
2. Hero: H1 "LANDING PAGE PRO PARA ADVOGADOS" (PRO em azul), subtítulo, ancoragem de preço R$ 597, botão verde WhatsApp, linha de confiança OAB, mockup MacBook com página jurídica de exemplo, frases rotativas de áreas do Direito
3. Dor x Solução: 3 colunas (foco em conversão, autoridade imediata, alinhamento OAB)
4. O que está incluso nos R$ 597: cartão único de transparência com 6 itens + observação de domínio/hospedagem
5. Como funciona: 3 passos
6. FAQ acordeão: 5 perguntas
7. CTA final + formulário curto (Nome, Área de Atuação, WhatsApp) que monta mensagem pronta para o WhatsApp
8. Rodapé: razão social/CNPJ (a preencher), links rápidos, selo LGPD, créditos upndata-tecnologia, ícones sociais condicionais

## Regras do segmento (OAB)
- Sem promessa de resultados, sem captação sensacionalista, sem prova social fictícia.
- Conteúdo informativo e ético; validação final do conteúdo é do advogado responsável.

## Conversão
- WhatsApp único via `WHATSAPP_NUMBER` em `src/config.ts`, mensagens editáveis em `WHATSAPP_MESSAGES`.
- Formulário: honeypot, máscara BR de telefone, validação amigável, estado de carregamento, sucesso só com confirmação do backend, erro preserva campos e oferece WhatsApp.

## Pendências (a preencher no `src/config.ts`)
- `WHATSAPP_NUMBER` real
- `EMPRESA`: razão social, CNPJ, e-mail, endereço, redes sociais
- `LEAD_API_URL`: endpoint central de gravação de leads
- `TRACKING`: IDs de Google Ads/GA4 e Meta Pixel (opcionais)
