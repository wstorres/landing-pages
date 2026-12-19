# Guia de Configuração — Landing Page Pro para Advogados

Guia em linguagem simples para configurar e publicar esta landing page.

## 1. Visão geral

Esta página vende o serviço "Landing Page Pro para Advogados" (R$ 597, pagamento único) e capta leads pelo WhatsApp e por um formulário curto. Tudo que varia por negócio está em **um único arquivo**: `src/config.ts`. Você não precisa entender o resto do código.

## 2. Instalar e rodar

```
pnpm install
pnpm run dev      # roda local
pnpm run check    # lint + typecheck
pnpm run build    # build de produção (pasta dist/)
```

## 3. Diretórios

```
public/            imagens estáticas, favicon, robots.txt, sitemap.xml
src/components/    seções da página (Hero, Faq, LeadForm, etc.)
src/components/icons/SocialIcons.tsx  ícones oficiais de redes sociais
src/lib/           validação, envio de leads, tracking
src/config.ts      TODA a configuração do negócio
index.html         título, descrição e SEO da página
```

## 4. Tabela do `src/config.ts`

| Chave | O que faz |
|---|---|
| `LP_ID` | Identificador único desta LP. Nunca reaproveite o de outro projeto. |
| `EMPRESA` | Nome, slogan, razão social, CNPJ, e-mail, endereço e redes sociais. Redes vazias não aparecem no rodapé. |
| `WHATSAPP_NUMBER` | Número único de atendimento, com código do país + DDD, só dígitos (ex.: `5511999999999`). |
| `WHATSAPP_MESSAGES` | Textos das mensagens prontas de cada botão. |
| `HERO` | Título, subtítulo, preço, CTA, frases rotativas, estilo delas (`HERO_ROTATING_STYLE`) e imagem do mockup. |
| `DOR_SOLUCAO` | Seção "Por que ter uma landing page" (3 colunas). |
| `INCLUI` | Checklist do que está incluso nos R$ 597 + observação de domínio/hospedagem. |
| `COMO_FUNCIONA` | Os 3 passos. |
| `FAQ` | Perguntas e respostas do acordeão. |
| `FORM_CONFIG` | Título, subtítulo, aviso de privacidade e campos do formulário. |
| `CTA_FINAL` | Chamada de encerramento e botão. |
| `PRIVACY_CONFIG` | Selo LGPD, texto da política e retenção (meses). |
| `SEO` | Título, descrição e palavras-chave (também no `index.html`). |
| `LEAD_API_URL` | Endpoint do backend central de leads. Vazio = captura online desativada. |
| `TRACKING` | IDs públicos de Google Ads/GA4 e Meta Pixel. Vazio = scripts não carregam. |

## 5. Cores e fontes

- Fundo: `#0B0D10` (principal) e `#11161D` (cartões)
- Azul elétrico: `#0095FF` / `#0EA5E9` (destaques, "PRO", ícones)
- Verde de conversão: `#22C55E` (somente botões de ação)
- Vermelho: `#EF4444` (etiqueta de preço e avisos)
- Texto secundário: `#9CA3AF` / `gray-400`
- Fonte: Inter (Google Fonts), carregada no `index.html`

## 6. Imagens e logo

- A imagem do mockup vem do `HERO.mockupImagem` (hoje, uma foto de banco de imagens com licença livre). Troque pela URL de uma imagem própria do escritório se preferir.
- Favicon: `public/favicon.svg`.
- Para trocar a logo do cabeçalho, edite o componente `src/components/Header.tsx`.

## 7. Textos

Todos os textos visíveis vêm de `src/config.ts`. Altere lá — não há texto fixo nas seções (exceto rótulos estruturais como "Passo").

## 8. WhatsApp

Um único número em `WHATSAPP_NUMBER`. Os links são montados como
`https://wa.me/NUMERO?text=mensagem` com codificação segura. Nunca coloque
CPF ou dado sensível nas mensagens. As mensagens são editadas em `WHATSAPP_MESSAGES`.

## 9. Formulário e campos

Padrão: 3 campos — Nome do Advogado, Área de Atuação (lista) e WhatsApp com DDD.
Cada campo tem `name`, `label`, `type`, `required`, `placeholder`, `options` e
`errorMessage`. Máscara de telefone BR automática. Honeypot anti-spam embutido.
Não colete CPF nem dados sensíveis sem justificativa e avaliação de segurança.

## 10. API central (leads)

Enquanto `LEAD_API_URL` estiver vazio, o envio do formulário **não grava nada**:
a página mostra aviso honesto e oferece o WhatsApp. Quando o endpoint existir,
basta preencher a variável. O contrato completo está em `INTEGRATION-CONTRACT.md`.
A organização é validada no servidor — nunca confie no navegador.

## 11. Privacidade (LGPD)

Coleta mínima (nome, área, WhatsApp), aviso visível no formulário, base legal de
consentimento, sem dados pessoais em URLs, UTMs, eventos ou logs. Procedimento
de exclusão: solicitação pelo mesmo canal de contato. Retenção configurável em
`PRIVACY_CONFIG.retencaoMeses`.

## 12. Testes

- `pnpm run dev`: navegar pela página, menu mobile, acordeão, formulário (campos obrigatórios, telefone inválido, envio), links de WhatsApp.
- `pnpm run check` e `pnpm run build` antes de publicar.
- Sem API central: o teste do envio termina no aviso de "não gravado" — é o comportamento correto por enquanto.

## 13. Publicação no Cloudflare Pages (gratuito)

1. Suba o projeto em um repositório Git.
2. No Cloudflare Pages, crie o projeto apontando para o repositório.
3. Build command: `pnpm run build` — Output directory: `dist`.
4. Nas variáveis de ambiente do projeto, cadastre apenas variáveis públicas (`VITE_LP_ID`, `VITE_LEAD_API_URL`, IDs de tracking). Nenhum segredo.
5. Publique e teste o endereço gratuito `*.pages.dev` em produção (HTTPS automático).

## 14. Problemas comuns

- **Botão do WhatsApp não abre:** confira `WHATSAPP_NUMBER` (só dígitos, com 55 + DDD).
- **Formulário diz que não registrou:** `LEAD_API_URL` está vazio ou o endpoint respondeu erro — comportamento esperado sem backend.
- **Ícones sociais não aparecem:** as URLs em `EMPRESA.redes` estão vazias.
- **Página em branco:** rode `pnpm run check` e veja erros de digitação no `config.ts`.

## 15. Checklist de entrega

- [ ] `WHATSAPP_NUMBER` real configurado
- [ ] Razão social, CNPJ, e-mail e endereço preenchidos
- [ ] `LEAD_API_URL` definido (ou pendência registrada)
- [ ] `LP_ID` único confirmado
- [ ] Testes de formulário e WhatsApp feitos
- [ ] `pnpm run check` e `pnpm run build` passando
- [ ] Publicada no Cloudflare Pages com HTTPS
- [ ] Conteúdo validado quanto às normas da OAB pelo advogado responsável
