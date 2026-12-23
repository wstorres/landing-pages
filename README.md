# Landing Pages

Cada pasta é uma landing page completa e independente.

- template-base: modelo limpo para copiar a cada projeto novo
- regulariza-sp: regularização de imóveis em São Paulo
- implante-dent-lead: captura de leads para clínica de implantes dentários (público 40+)
- implante-capilar-lead: captura de leads para 99 Capilar — implante capilar (homens e mulheres)
- advocacia-lead: captura de leads para Andrade & Martinelli Associados — direito previdenciário
- arquitetura-lead: captura de leads para Andrade & Guitierre Arquitetura — projetos, regularizações e alvarás
- eletricista-lead: captura de leads para Cardoso Eletricista — instalações, reparos e manutenção elétrica
- engenharia-led: captura de leads para Engenharia Mestre — engenharia elétrica e segurança do trabalho (V2)
- implandedontia: captura de leads para Implante Mestre — implantes dentários (V2)
- implantedontia-blog: blog de aquisição e leads para Implante Real — implantes dentários (Blog Factory V2)
- regularizacao-imoveis-blog: blog de aquisição e leads para Regulariza Real — regularização de imóveis (Blog Factory V2)
- implantedontia-v3-blog: captura de leads para Implante Real — implantes dentários (LP Factory V2)
- transporte-blog: captura de leads para Rota-Log Transportes — coleta e entrega de volumes (LP Factory V2)
- rag-informatica-blog: captura de leads para RGA Informática — manutenção de computadores e notebooks (LP Factory V2)
- Advogado-cardoso-blog: captura de leads para Advocacia Cardoso e Associados — consultoria jurídica (LP Factory V2)
- upndata-blog: captura de leads para Upndata Marketing Digital — sites otimizados a vendas (LP Factory V2)
- template-reg-v3: regularização de imóveis em São Paulo — Regulariza SP (LP Factory V3)

Para rodar uma delas: entre na pasta, rode npm install e depois npm run dev.

# Para rodar no seu computador:

pnpm install

pnpm run dev

---

## Para copiar o projeto para template:

cd /f/vibe-coding/Landing-page
mkdir template-base-v3 
tar --exclude=node_modules --exclude=dist --exclude=.git --exclude=.env --exclude=.env.local \
    -cf - -C advogado-cardoso-blog . | tar -xf - -C template-base-v3
ls -a template-base-v3

---
## Testar a performance de carregamento do site. 
pnpm run build
pnpm run preview        # normalmente abre em http://localhost:4173
npx lighthouse http://localhost:4173 --preset=perf --form-factor=mobile --view

---
## Build Github Pages

    Passo 1:
    cd /f/vibe-coding/Landing-page/nome-do-projeto  
    pnpm run build
    cp dist/index.html dist/404.html
    npx gh-pages -d dist

    Passo 2: 
    Abra o repositório landing-page no GitHub (github.com/wstorres/landing-page), clique na aba Settings que fica na barra de cima, no próprio repositório, e no menu da esquerda clique em Pages. Lá, em Build and deployment, deixe Source como Deploy from a branch, escolha a branch gh-pages com a pasta / (root) e clique em Save. Depois de 1 a 2 minutos, o link aparece no topo dessa mesma página, normalmente https://wstorres.github.io/landing-page/.

    Se a branch gh-pages não aparecer na lista, confira em Code > Branches se ela foi criada. Se o repositório for privado e a opção de Pages não aparecer, é a limitação do plano gratuito que comentei antes. 

---
    





