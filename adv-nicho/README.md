# Landing Page Pro para Advogados (LP-ADV-LANDINGPAGEPRO-597-V1)

Landing page de alta conversão (dark mode) para vender o serviço
"Landing Page Pro" — páginas feitas sob medida para advogados, por R$ 597
(valor fixo, pagamento único). Captação por WhatsApp e formulário curto.

## Stack

React + Vite + TypeScript + Tailwind CSS. Sem banco próprio, sem API própria.
Toda a configuração do negócio está em `src/config.ts`.

## Rodar

```
pnpm install
pnpm run dev
pnpm run check
pnpm run build
```

## Documentação

- `GUIA-DE-CONFIGURACAO.md` — guia completo em linguagem simples
- `INTEGRATION-CONTRACT.md` — contrato do backend central de leads
- `briefing.md` — briefing e pendências do projeto

## Publicação

Cloudflare Pages Free (build: `pnpm run build`, saída: `dist`). Detalhes no guia.
