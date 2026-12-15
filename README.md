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
- transporte-blog: captura de leads para Transportadora Real — coleta e entrega de volumes (LP Factory V2)
- rag-informatica-blog: captura de leads para RGA Informática — manutenção de computadores e notebooks (LP Factory V2)
- Advogado-cardoso-blog: captura de leads para Advocacia Cardoso e Associados — consultoria jurídica (LP Factory V2)

Para rodar uma delas: entre na pasta, rode npm install e depois npm run dev.

# Para rodar no seu computador:

pnpm run dev

---

## Para copiar o projeto para template:

cd /f/vibe-coding/Landing-page
mkdir template-base-v3 
tar --exclude=node_modules --exclude=dist --exclude=.git --exclude=.env --exclude=.env.local \
    -cf - -C advogado-cardoso-blog . | tar -xf - -C template-base-v3
ls -a template-base-v3

---
## Testar a performance de crremento do site. 
pnpm run build
pnpm run preview        # normalmente abre em http://localhost:4173
npx lighthouse http://localhost:4173 --preset=perf --form-factor=mobile --view

---






