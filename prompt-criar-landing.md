# Prompt para criar uma nova Landing Page (esteira)
  > Este arquivo serve para criar uma landing page nova em poucos minutos, (layout, botões, formulário, configuração, texto) personalizavel e adaptavel para diversos cliente ou segmento, usando como modelo/copia projetos já existentes. 

## Como usar (3 passos) - Orientações Gerais

   1. **Preencha o BRIEFING** (seção 1). Quanto mais completo, menos retrabalho.
   2. **Copie o PROMPT MESTRE** (seção 2, o bloco inteiro) e cole na ferramenta:
      - **Antigravity:** abra a pasta raiz do repositório e cole. Ele lê o projeto `implante-dent-lead` direto do seu computador como referência. Anexe as imagens de referência e o logo, se tiver.
      - **Bolt.new:** ele não enxerga o seu computador. Por isso o prompt traz a especificação completa e funciona sozinho. Anexe as imagens e o logo. Se preferir, importe o repositório do GitHub no Bolt antes de colar.
   3. **Confira o resultado** com `cd nome-da-pasta`, `npm install` e `npm run dev`. Depois use o checklist da seção 4.
   4. **Cole o Prompt** Use o codigo abaixo apartir do item **1. BRIEFING**.

---

## 1. BRIEFING (preencha antes de colar)

```
BRIEFING
- Nome da pasta do novo projeto** (minúsculas, sem acento, com hífen): [eletricista-lead].
- Onde guardar: na raiz do repositório, na pastas: `./landing-page`
- Nome da empresa / marca: [Carsoso Eletricista]
- Slogan (opcional): [Confiança e respeito é nosso estilo de trabalho]
- Segmento e serviço principal: [Eletricista]
- Qual o problema resolve: [Instalações elétricas, Reparos, Manutenção, Residenciasis e Industriais]
- Público alvo (quem queremos atrair): [Proprietários e donos de imóveis residenciais e Comerciais]
- Clonar do projeto: `implante-dent-lead` no path: `./landing-page/implante-dent-lead`
- Paleta de cores (se tiver em branco): Identique e aplique uma paleta que seja ideal para o seguimento apresentado.
- Backgroud: [Médiamente escuro = overlayOpacity = 0.50 a 0.60]
- Imagem de fundo (se tiver em branco sugerir uma para relacionado ao segmento):  [URL]
- Rastreamento SEO/Palavra chave: [Instalações elétricas, Reparos, Manutenção, Residenciasis e Industriais, instalação de ar-condicionado, portões elétricos, Cameras de segurança, ventilador de teto, chuveiros, tomadas, dijuntores]
- Rastreamento SEO/Plataforma: [Google, Instagram, Facebook]
- Rastreamento SEO/Tipo de campanha: [Google Ads, Instagram Ads, Facebook Ads]



---

## 2. PROMPT MESTRE (copie tudo dentro do bloco abaixo)

````
Você vai criar uma NOVA landing page de captura de leads, em uma pasta nova, usando como base técnica e visual o projeto de referência, citados no `BRIEFING`. O resultado deve ser um template configurável, com informações claras, que uma pessoa leiga adapta para qualquer negócio mexendo só em `src/config.ts` possibilitando alterações de textos, fontes, paleta de cores, link de whatsapp, frases, imagens, logotipo, efeitos, parametros de formulario e outras informações que podem vir para adequar a necessidade do cliente. Use os dados personaizaveis do BRIEFING que acompanha este prompt.

Antes de codar, me mostre um plano de até 8 linhas com: nome da pasta, melhorias identificadas, propostas e o que você vai assumir onde o briefing ficou em branco. Depois siga sem esperar resposta, a não ser que falte algo essencial (WhatsApp ou nome da empresa).

## 0. REGRAS DE OURO
1. Crie SOMENTE a pasta nova na raiz do repositório (`landing-page`). Nunca altere, mova ou apague arquivos de referência, `template-base` ou de outras landings. As únicas exceções permitidas fora da pasta nova são: adicionar uma linha no `README.md` da raiz listando o projeto novo.
2. Use a mesma stack do projeto de referência: React + Vite + TypeScript + Tailwind CSS, sem bibliotecas pesadas. Mesma organização de pastas (`src/components`, `src/lib`, `src/config.ts`, `img/` ou `public/`).
3. Nenhum texto, cor, número, link, efeitos, fontes, parametros de configurações ou imagem pode ficar fixo dentro dos componentes. Tudo deve ser exibido em `src/config.ts`.
4. Nunca coloque chaves secretas ou tokens privados no código do site.
5. Copie dos arquivos de referência apenas a ESTRUTURA e o COMPORTAMENTO. Não copie textos, nome, logo, contatos ou imagens dos projetos existentes,  nem de marcas das imagens de referência. As imagens de referência servem só para gerar estilo e tom de texto.
6. Use frases clichês ou gatilhos mentais do segmento para atrair clientes interessados.
7. Não invente números, percentuais, prêmios, "garantias" ou promessas de resultado. Se o segmento for regulado (advocacia, saúde, contabilidade, imobiliário), escreva sem prometer resultado e sem captação agressiva, respeitando as regras do conselho da profissão.
8. Se precisar fazer algo fora do que está descrito aqui, PERGUNTE antes.

## 1. MODO DE TRABALHO
- Se você tem acesso à pasta do repositório (Antigravity): leia `implante-dent-lead/src/config.ts`, os componentes, `src/lib` e o `GUIA-DE-CONFIGURACAO.md` antes de começar, e reaproveite a arquitetura, os nomes de campos e o estilo de código.
- Se você NÃO tem acesso a essa pasta (raiz): construa tudo seguindo a especificação das seções 3 a 8 abaixo, que descreve o projeto de referência por completo.

## 2. SAÍDA
Pasta nova: `./<nome-da-pasta-do-briefing>/` contendo um projeto completo e independente (próprio `package.json`, `src`, `config.ts`, `index.html`, `.gitignore`, `README.md`, `GUIA-DE-CONFIGURACAO.md`, `briefing.md` com o briefing recebido). Deve rodar com `npm install` e `npm run dev`, e gerar build sem erros com `npm run build`.

## 3. LAYOUT (igual ao projeto de referência)
Página única, com visual moderno do tipo anúncio de rede social: forte, limpo, carregamento rápido, mobile first, design responsivo, SEO e otimização de conversão. Em uma tela (100svh no desktop) o visitante já vê: cabeçalho, hero com texto e formulário, e a faixa de confiança logo abaixo. Rodapé completo no fim da mesma página, incluindo compliance LGPD.

**3.1 Cabeçalho (fixo no topo, fundo sólido na cor escura da marca)**
- Logo à esquerda (arquivo enviado em `img/` ou `public/`; se não houver logo, gere um logotipo provisório: ícone simples + nome da marca em texto, com cores do tema, e deixe claro no guia como trocar).
- Menu de navegação com rolagem suave até as seções (`scroll-behavior: smooth` e `scroll-margin-top` para não esconder o título atrás do cabeçalho). Itens configuráveis em `config.ts` (rótulo + id da seção). 

**Itens padrão (menu e corpo da página):**
Início, Quem Somos, Como funciona, Dúvidas, Contato.

- No celular: menu hambúrguer que abre um painel, fecha ao clicar em um item, fecha com Esc, navegável por teclado e com `aria-expanded`/`aria-label`.
- À direita, botão "Agendar pelo WhatsApp" (texto configurável) com logo oficial, que abre o WhatsApp com mensagem pronta de agendamento.
- Cada parte do cabeçalho (menu, botão, texto ao lado do logo) pode ser ligada ou desligada pelo config.

**3.2 Hero**
- Imagem de fundo relacionada ao segmento (arquivo enviado, link do briefing ou foto de banco gratuito como Unsplash/Pexels, em WebP, com carregamento prioritário). Fácil de trocar por uma variável no config.
- OVERLAY escuro por cima da imagem para garantir leitura: `overlayColor` (padrão = cor escura da marca) e `overlayOpacity` = padrão 0.7 em degradê (ajustável em src/config.ts). O texto do hero é branco com contraste AA, pode ter text-shadow sutil. Esse ponto é obrigatório: no projeto de referência já houve problema de overlay sumir e o texto ficar ilegível.
- Coluna esquerda: etiqueta pequena (marca · cidade), título grande em duas linhas (a segunda linha com a palavra de destaque na cor de destaque), frase rotativa, subtítulo e selos com ícone de check.
- Coluna direita: card do formulário com fundo branco, cantos arredondados e sombra suave (seção 5).
- Frase rotativa: troca sozinha a cada 3,5 s com fade e leve deslize para cima, em loop, pausa com o mouse em cima e respeita `prefers-reduced-motion`. Crie de 6 a 8 frases em formato de pergunta ou dor do cliente, usando as dores do briefing ou (sugiraas dores mais pesquisadas para gerar engajamento) use o tom das imagens de referência, se houver, e a última sempre uma chamada para agir.

**3.3 Faixa de confiança**: 4 itens curtos com ícone (padrão: Atendimento rápido, Transparência, Análise do seu caso, Cuidamos de todo o processo, Segurança, Experiência). Textos e ícones configuráveis.

**3.4 Seções opcionais** (cada uma com `enabled: true/false` no config; se desligada, some também do menu):
- "Como funciona": 3 a 4 passos curtos com número e ícone.
- "Dúvidas frequentes": 4 a 6 perguntas em acordeão acessível (HTML `details/summary` ou equivalente leve).
- "Contato": endereço, horário, telefone, e-mail, botão "Como chegar" (link para o Google Maps montado a partir do endereço) e, opcionalmente, mapa incorporado com `loading="lazy"`.
Mantenha a página leve. Nada de carrossel, vídeo automático ou bibliotecas de animação.

**3.5 Rodapé (personalizável)**: nome da marca, endereço, telefone, e-mail, horário, redes sociais, badges (só aparecem as que tiverem link), CNPJ e registro profissional (opcionais), link de política de privacidade (abre um modal com texto editável em `privacyText`, em linguagem simples, citando a LGPD) e direitos autorais com o ano automático.

**3.6 Elementos fixos de conversão**
- Botão flutuante do WhatsApp no canto inferior direito com animação convidativa: anel de pulso suave, um pequeno balanço a cada ~10 s e um balão "Fale com a gente" (texto configurável) que aparece uma vez após ~5 s. A animação para depois do primeiro clique. Respeita `prefers-reduced-motion`.
- No celular, barra fixa no rodapé "Falar com especialista" que rola até o formulário (some quando o formulário já está visível).

## 4. WHATSAPP (variável e mensagens)
- Exporte em `config.ts` a constante `WHATSAPP_NUMBER` (só números, com DDI e DDD). Todos os botões e links usam essa única variável.
- Mensagens prontas separadas por contexto, todas editáveis em `whatsapp.messages`: cabeçalho, botão de agendar, botão flutuante, barra mobile, pós-envio do formulário. Aceitam variáveis entre chaves: `{marca}`, `{nome}`, `{telefone}`, `{situacao}`. Exemplo: "Olá! Vim pelo site da {marca} e quero agendar uma conversa."
- Use `encodeURIComponent` e o formato `https://wa.me/NUMERO?text=...`.

## 5. FORMULÁRIO (lado direito, fundo branco)
- Título e subtítulo configuráveis (padrão: "Fale com um especialista" / "Preencha em 30 segundos. É grátis.").
- Campos gerados a partir de uma lista no config (`form.fields`), cada um com: `name`, `label`, `type` (text, tel, email, select, textarea), `required`, `placeholder` e `options` (para select). Padrão: Nome (obrigatório), WhatsApp/Telefone com máscara brasileira e teclado numérico (obrigatório), E-mail (opcional) e lista "Qual é a sua situação?" (obrigatória). Dá para adicionar, remover e reordenar campos só mexendo na lista.
- Validação amigável, mensagem curta em vermelho suave abaixo do campo, só depois de sair do campo. Sem pop-ups.
- Botão grande na cor de destaque com texto e ícone de seta (configuráveis). Texto pequeno de segurança e link de privacidade. Checkbox de consentimento opcional (`form.requireConsent`).
- Ao enviar: botão em estado de carregando, bloqueio de duplo clique, campo honeypot escondido contra spam, envio para o destino escolhido (seção 6), evento "Lead" para Meta Pixel e Google Tag, e mensagem de sucesso no próprio card com botão "Continuar no WhatsApp" (mensagem pronta com nome e situação).
- Efeitos discretos para chamar atenção (configuráveis em `formEffects: { enabled, shakeOnLoad, glowEveryMs }`): um tremor único de até 4px, de ~0,6 s, cerca de 1 s após carregar, disparo de flash branco suave atrás do card e na borda (0 0 28px 8px rgba(255, 255, 255, 0.55), 0 0 0 3px rgba(255, 255, 255, 0.85)), com duração de 1.2s a cada 8s.. Os dois param para sempre quando a pessoa tocar, clicar ou focar em qualquer campo (`focusin` e `pointerdown` no card). Só CSS animation com transform/box-shadow, sem mexer no layout, e desligados com `prefers-reduced-motion`.
- MODO EMBED: `form.mode: "native" | "embed"`. Em "embed", o card continua igual (título, fundo branco, efeitos), mas o conteúdo vira um formulário externo (HubSpot, RD Station, Google Forms, Typeform, Tally etc.), configurado em `form.embed`: `{ type: "iframe" | "html", iframeUrl, height, html }`. Para iframe, use `loading="lazy"` e `title` acessível. Para `html` (scripts de plataformas), injete só o conteúdo que o dono colocou no config. Como clique dentro de iframe não chega à página, pare os efeitos quando a janela perder o foco para o iframe (`window.blur` com `document.activeElement` sendo o iframe). Explique no guia que o embed só deve receber código de fonte confiável.

## 6. DESTINO DOS LEADS (`leadDestination.type`, em `src/lib/leads.ts`)
- "webhook": POST em JSON (serve para Make, Zapier, n8n, e daí Trello, ClickUp e outros).
- "googleSheets": POST text/plain para um Web App do Google Apps Script (evita erro de CORS). Inclua no guia o código pronto do script.
- "hubspot": POST para a API pública de Forms (portalId e formGuid).
- "whatsappOnly": sem envio, abre o WhatsApp com a mensagem pronta.
Sempre enviar também: data/hora, página de origem e UTM (utm_source, utm_medium, utm_campaign). Se o envio falhar, mensagem amigável e botão do WhatsApp como alternativa. Para Trello e ClickUp, o guia ensina a usar Make ou Zapier, sem chave no front-end.

## 7. TEMA, SEO E DESEMPENHO
- Paleta em `theme`, aplicada por variáveis CSS: cor escura de fundo, cor principal, cor de destaque, cor do botão, cor do texto, fundo do card. Se o briefing disser "automática", proponha uma paleta combinando com o segmento e confira contraste AA. Fonte Inter ou Poppins com `preload` e `font-display: swap`.
- SEO a partir do config: `<title>`, description, Open Graph, Twitter card, canonical (se houver domínio), `lang="pt-BR"`, favicon gerado a partir do logo, `robots.txt`, `sitemap.xml` e dados estruturados JSON-LD do tipo LocalBusiness (nome, endereço, telefone, horário). Os dados do JSON-LD nunca podem divergir do que aparece na página.
- Rastreamento: Meta Pixel e Google Tag só carregam se houver ID. Opção `tracking.requireConsent`: quando verdadeira e houver algum ID, mostrar uma faixa simples de aceite e só carregar os scripts depois do "Aceitar".
- Meta de Lighthouse 90+: imagens com lazy load (menos a do hero), HTML semântico (header, main, section, footer), labels e foco visíveis, sem scripts desnecessários.

## 8. VALIDAÇÃO DA CONFIGURAÇÃO E MODO DESENVOLVIMENTO
- Em desenvolvimento, uma faixa discreta lista o que falta configurar (WhatsApp vazio ou de exemplo, destino do lead sem URL, nome da marca de exemplo, logo provisório). Essa faixa NÃO aparece no build final.
- Crie `npm run check` que lê o config e imprime no terminal o que está pendente, para usar antes de entregar ao cliente.

## 9. DOCUMENTAÇÃO (`GUIA-DE-CONFIGURACAO.md` dentro da pasta nova)
Em português simples, para pessoa leiga, passo a passo. Deve conter: o que é o projeto, o que instalar (Node.js LTS e um editor) e como visualizar; tabela de TODOS os campos do `config.ts` (o que é, exemplo e onde aparece); como trocar logo, imagem de fundo e cores; como mudar WhatsApp e mensagens; como ligar e desligar menu, seções, campos do formulário e efeitos; como usar o formulário embed; um tutorial por destino de lead (Google Planilhas com o código do Apps Script, HubSpot, Trello via Make, ClickUp via Make, webhook genérico); como instalar Meta Pixel e Google Tag; como testar se o lead chegou; como publicar (Vercel ou Netlify, lembrando de apontar o Root Directory para a pasta do projeto); problemas comuns; e um checklist final de entrega ao cliente.

## 10. ENTREGA
1. Rode `npm install` e `npm run build` dentro da pasta nova e corrija qualquer erro de TypeScript ou de build.
2. Adicione uma linha no `README.md` da raiz com o nome da pasta e uma descrição curta.
3. Ao terminar, responda com: lista dos arquivos criados, o que foi assumido onde o briefing estava em branco, e o que o usuário precisa preencher manualmente (por exemplo WhatsApp, URL do destino dos leads, logo definitivo). Confirme que nada fora da pasta nova foi alterado, exceto a linha do README da raiz.
````

---

## 3. FASE 2 (opcional): script para começar mais rápido

Depois que a primeira landing nova funcionar bem, vale automatizar o começo do processo. Cole este segundo prompt no Antigravity, uma única vez:

```
Crie na raiz do repositório o arquivo `scripts/nova-landing.mjs` (Node.js, sem dependências) e adicione em um `package.json` da raiz o script `"nova": "node scripts/nova-landing.mjs"`.

Uso: `npm run nova -- nome-da-pasta`
O script deve:
1. Validar o nome (minúsculas, números e hífen) e parar com mensagem clara se a pasta já existir.
2. Copiar `template-base` (ou `implante-dent-lead`, se não existir template-base) para `./nome-da-pasta`, ignorando `node_modules`, `dist`, `.git` e `.env`.
3. Criar dentro da nova pasta um arquivo `briefing.md` em branco com os campos da seção 1 do `prompt-criar-landing.md` e uma pasta `img/` vazia para o logo e as fotos.
4. Adicionar uma linha no `README.md` da raiz com o nome da pasta.
5. Mostrar no final os próximos passos: preencher o briefing, abrir a pasta no Antigravity, colar o prompt mestre e rodar `npm install` e `npm run dev`.
Não altere nenhuma outra pasta. Mostre o plano antes de codar.
```

Com isso, a esteira fica assim: `npm run nova -- clinica-sorriso` cria a pasta pronta, você preenche o briefing, joga as imagens em `img/` e cola o prompt mestre. O restante a IA faz.

---

## 4. Checklist de entrega ao cliente

- [ ] Nome da empresa, endereço, telefone e e-mail conferidos no topo, no contato e no rodapé
- [ ] `WHATSAPP_NUMBER` correto e mensagens testadas (cabeçalho, flutuante, formulário)
- [ ] Logo definitivo no lugar do provisório
- [ ] Imagem de fundo com licença de uso e texto legível (overlay ativo)
- [ ] Envio de teste do formulário chegando no destino escolhido (planilha, CRM ou card)
- [ ] Menu levando a cada seção, no desktop e no celular
- [ ] Textos revisados, sem promessas de resultado ou números que não possam ser comprovados
- [ ] Meta Pixel e Google Tag disparando (se o cliente usar), com aceite de cookies quando exigido
- [ ] `npm run check` sem pendências e `npm run build` sem erros
- [ ] Publicado (Vercel ou Netlify) e testado no celular de verdade
- [ ] Entregue o guia de configuração junto com o projeto (sem `node_modules`, sem `dist` e sem arquivos `.env`)

## 5. Dicas para ganhar produtividade

- **Peça sempre a lista de arquivos alterados** no final. Se aparecer algo fora da pasta nova, desfaça com `git checkout nome-do-arquivo`.
- **Ajustes pequenos viram pedidos curtos**, um de cada vez: "aumente o título no celular", "troque a cor do botão para #F59E0B". Pedidos grandes misturados fazem a IA mexer no que você não pediu.
- **Guarde o `briefing.md` de cada cliente** na pasta do projeto. Quando ele pedir uma mudança daqui a meses, você tem tudo registrado.
- **Melhore o `template-base` com o tempo.** Se uma landing nova ficou com um detalhe melhor (um efeito, uma seção), leve esse detalhe para o `template-base` e as próximas já nascem melhores.
- **Imagens:** prefira arquivos WebP leves (até uns 200 KB). Use só fotos suas, do cliente ou de bancos com uso comercial liberado.
-  **Paleta de cores** - Use uma paleta de cores profissional e atraente, que combine com o segmento proposto. Peça para a IA sugerir uma paleta de cores com base no segmento da empresa e confira se o contraste está bom.
