# Guia de Configuração — Template Advogado v2

Este template foi estruturado para que **toda personalização de escritório e área jurídica** seja feita apenas nos arquivos de configuração, sem editar componentes React.

---

## 1. Trocar dados do escritório (`src/config.ts`)
Edite o objeto `office` em `src/config.ts`:
- `name`: nome exibido no cabeçalho, mensagens e rodapé.
- `legalName`: razão social exibida apenas no rodapé.
- `oabNumber` e `oabSection`: número e seccional da OAB (ex.: `123456` e `SP`).
- `whatsapp`: número com DDI + DDD, apenas dígitos (ex.: `5511999999999`).
- `address`, `city`, `hours`, `email`, `social`: dados de contato.
- `authority`: números opcionais (`years`, `cases`, `googleRating`, `googleReviewsUrl`). Se todos estiverem vazios, a seção desaparece.
- `team`: foto e bio opcionais (`photoUrl`, `name`, `role`, `bio`). Só aparece se `photoUrl` estiver preenchido.
- `topBar`: barra superior (`enabled` e `text`).

Em modo de desenvolvimento (`pnpm dev`), o console lista automaticamente os campos obrigatórios que ainda estiverem vazios.

---

## 2. Criar ou editar uma landing por área (`src/landings/`)
Cada área fica em um arquivo próprio:
- `src/landings/previdenciario.ts` (`/previdenciario`)
- `src/landings/civil.ts` (`/civil`)
- `src/landings/familia.ts` (`/familia`)

A rota raiz `/` abre a área definida em `defaultLanding` no `src/config.ts`.

Para criar uma nova área:
1. Duplique um dos arquivos em `src/landings/`.
2. Atualize `slug`, textos, `situations` (8 cards), `quiz`, `urgency`, `howItWorks`, `objections`, `documents`, `faq` e `seo`.
3. Registre a nova landing em `src/config.ts` (`landings`) e no roteamento de `src/App.tsx`.

---

## 3. Editar o Quiz (`quiz.steps[]`)
Dentro de cada arquivo em `src/landings/*.ts`, edite `quiz.steps` (etapas 1 a 3):
- `question`: pergunta exibida na etapa.
- `options`: lista de `{ label, notice? }`. O campo `notice` é opcional e exibe um aviso informativo quando aquela opção é escolhida.
- A etapa 4 (Nome e WhatsApp com máscara e validação de DDD) é fixa e envia as respostas para o WhatsApp configurado.

---

## 4. Ligar ou desligar `noindex` (SEO)
Em cada arquivo de landing (`src/landings/*.ts`), dentro de `seo`:
- `noindex: true` → aplica `noindex, nofollow` (recomendado para páginas exclusivas de anúncios pagos).
- `noindex: false` → aplica `index, follow` (padrão para tráfego orgânico).
- `canonical`: URL canônica da página (opcional; se vazio, usa a URL atual sem parâmetros).
- `ogImage`: caminho local da imagem de compartilhamento (ex.: `/img/logo-justica-verde.svg`).

---

## 5. Informar GTM e WhatsApp
- **GTM:** preencha `office.gtmId` em `src/config.ts` (ex.: `GTM-XXXXXXX`). Se ficar vazio, o script do GTM não é carregado.
- **Eventos enviados ao `dataLayer`:** `quiz_start`, `quiz_step`, `quiz_complete`, `lead_submit` e `whatsapp_click` (com `origin` e `area`).
- **WhatsApp:** preencha `office.whatsapp` em `src/config.ts` com DDI + DDD + número.

---

## 6. Conformidade OAB (Provimento 205/2021) — O que NÃO escrever
Para manter o site em conformidade ética, **nunca** adicione:
- Menção a gratuidade ("consulta grátis", "não cobramos consulta", "análise gratuita").
- Valores, descontos, parcelamentos ou formas de pagamento.
- Promessa ou garantia de resultado ("ganho garantido", "causa ganha").
- Comparação com outros escritórios ou autopromoção mercantilista.
- Depoimentos de clientes digitados manualmente.
- Logotipo ou brasão da OAB (use apenas o número de inscrição em texto no rodapé).
