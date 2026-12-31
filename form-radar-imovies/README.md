# Radar de Imóveis — Leilões e Vendas da Caixa

Página web estática (HTML, CSS e JavaScript puro) com persistência local no navegador via **IndexedDB** e backup em **JSON**.

## Como visualizar o projeto

### Opção 1: Abrir direto no navegador (sem servidor)
1. Abra a pasta `form-radar-imovies`.
2. Dê um duplo clique no arquivo `index.html` (ou arraste-o para uma aba do Chrome/Edge).

### Opção 2: Levantar um servidor local
Se preferir rodar via `localhost` (por exemplo, para testar em rede local ou celular):

**Usando Python:**
```powershell
cd f:\vibe-coding\Landing-page\form-radar-imovies
python -m http.server 8080
```
Depois acesse: `http://localhost:8080`

**Usando Node.js:**
```powershell
cd f:\vibe-coding\Landing-page\form-radar-imovies
npx serve . -p 8080
```
Depois acesse: `http://localhost:8080`

## Como testar (Etapa 1)
1. Arraste os arquivos `Lista_imoveis_SP.csv` e `Lista_imoveis_MG.csv` da Caixa para a área de importação.
2. Use os filtros ou marque **"Apenas cidades do meu perfil"** para ver os imóveis pontuados de 0 a 100.
3. Clique em **"Meu Perfil & Pesos"** no topo para ajustar cidades, tipos e pesos da nota.
