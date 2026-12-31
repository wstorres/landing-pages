Crie o "Radar de Imóveis", uma página web simples para eu achar, acompanhar e decidir a compra de um imóvel nos leilões e vendas da Caixa.

Layout: use o mesmo visual do projeto do formulário de usucapião (form-usucapiao) que já fizemos. Abra esse projeto e reaproveite cores, fontes, cabeçalho, caixas e botões. Se não encontrar, me pergunte onde está antes de continuar.

Tecnologia: um único index.html com CSS e JavaScript puro, sem servidor, que funcione abrindo no navegador. Salve os dados no IndexedDB e tenha botão para exportar e importar um backup em JSON. Português do Brasil, funcionando bem no celular.

Entrada dos dados: eu arrasto os arquivos Lista_imoveis_SP.csv e Lista_imoveis_MG.csv da Caixa. São em latin-1, separados por ";", com linhas de título antes do cabeçalho (ache o cabeçalho que começa com "N° do imóvel"). Colunas: número, UF, cidade, bairro, endereço, preço, valor de avaliação, desconto, financiamento, descrição, modalidade e link. Preços vêm como 257.617,32 e o desconto como 36.27. Tipo, quartos e áreas devem ser extraídos da descrição.

Meu perfil (já preenchido e editável): casa de campo para aposentadoria, clima ameno, natureza, sossego e estrutura básica, até 250 km de São Paulo. Cidades: Extrema, Poços de Caldas, São Lourenço, Itajubá, Itapeva, Camanducaia, Caldas, Andradas, Toledo, Socorro, Serra Negra, Águas de Lindóia, Amparo, Bragança Paulista, Joanópolis e Atibaia. Atenção: Itapeva é a de MG, não a de SP. Tipos padrão: casa e terreno.

Busca: filtros por cidade, tipo, preço máximo, área mínima de terreno, desconto, modalidade e financiamento, com filtros salvos por nome. Dê uma nota de 0 a 100 para cada imóvel, com pesos que eu possa mudar (cidade preferida, casa, tamanho do terreno, preço, desconto), e mostre o porquê da nota.

Acompanhamento: botão de favorito e etapas "Analisando, Visitar, Documentos, Dar lance, Comprado, Descartado". A cada nova importação, compare pelo número do imóvel e mostre o que é novo, mudança de preço, mudança de modalidade e o que saiu da lista. Guarde o histórico. Importante: o CSV não diz se foi arrematado, então marque como "saiu da lista, conferir no site" e me deixe registrar o resultado. Só compare o estado cujo arquivo foi importado.

Ficha do imóvel: link da Caixa, link do Google Maps pelo endereço, datas e valores do 1º e 2º leilão (digitados por mim, com contagem regressiva), fotos e anotações, links de edital e matrícula, e checklist (matrícula atualizada, edital lido, ocupação, IPTU, processo no TJSP, visita, vizinhos, risco de enchente e barranco, advogado).

Calculadora: lance, comissão do leiloeiro (padrão 5%), ITBI, registro, dívidas, reforma e desocupação, todos editáveis. Mostre o custo total, a comparação com o valor de mercado que eu informar e o lance máximo para não passar do meu teto.

Extras: comparar até 3 imóveis lado a lado, lista de alertas de leilões próximos e exportar a ficha em PDF pela impressão do navegador.

Faça em etapas e me mostre cada uma funcionando antes da próxima: 1) importação e filtros, 2) favoritos e comparação entre importações, 3) ficha e calculadora, 4) extras. Teste com os dois CSVs reais. Não invente dados e não faça scraping do site da Caixa.
