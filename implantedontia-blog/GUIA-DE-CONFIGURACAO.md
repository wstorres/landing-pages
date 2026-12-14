# Guia de Configuração — Blog Implante Real

1. Instale dependências com `pnpm install` e rode `pnpm run dev`.
2. Edite `src/config.ts` para alterar marca, `WHATSAPP_NUMBER`, cores, redes sociais (`SOCIAL_LINKS`) e formulário (`/contato`).
3. Para publicar novos artigos, crie arquivos `.md` em `src/content/posts/` e altere `draft: false` somente após revisão do responsável técnico (CRO).
4. Valide antes de publicar com `pnpm run check` e `pnpm run build`.
5. Publique no **Cloudflare Pages Free** com Root directory `implantedontia-blog`, Build command `pnpm run build` e Output directory `dist`.
