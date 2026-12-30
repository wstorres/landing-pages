# Rota de Entregas

Aplicação web responsiva (mobile-first) para planejar e otimizar rotas de entregas sem uso de API paga ou chave de API.

## Arquivos do projeto

- `index.html` — Interface e lógica completa (busca de CEP, geocodificação e otimização de rota).
- `Code.gs` — Script independente para Google Apps Script (opcional, para registrar as rotas otimizadas em uma planilha do Google Sheets).

## Serviços utilizados (gratuitos e sem chave)

1. **ViaCEP** (`https://viacep.com.br`): preenche automaticamente rua, bairro e cidade/UF ao digitar o CEP. Se o CEP não retornar a rua, o campo fica liberado para digitação manual.
2. **Photon** (`https://photon.komoot.io`): converte os endereços em coordenadas geográficas. Quando o número exato não é encontrado, utiliza a posição da rua e exibe o aviso **"posição aproximada"**.
3. **OSRM Trip** (`https://router.project-osrm.org`): calcula a sequência otimizada considerando o trajeto inteiro (`source=first&destination=last&roundtrip=false`), retornando distância total em km e tempo estimado.

## Como levantar e testar localmente

Como o projeto é estático (`index.html`), basta servir a pasta com qualquer servidor HTTP local (ou abrir o arquivo diretamente no navegador).

### Opção 1: Python (recomendado)

No terminal, dentro da pasta `rota-de-entregas`:

```powershell
python -m http.server 8080
```

Acesse no navegador: `http://localhost:8080`

### Opção 2: Node.js (`npx`)

```bash
cd rota-de-entregas
npx serve -l 8080 .
```

Acesse no navegador: `http://localhost:8080`

### Testando no celular (mesma rede Wi-Fi)

1. Descubra o IP local do seu computador no Windows (`ipconfig`, campo **Endereço IPv4**).
2. Inicie o servidor na porta `8080`.
3. No navegador do celular, acesse `http://<SEU_IP>:8080`.

## Como configurar o Google Sheets (`Code.gs`) — Opcional

1. Crie uma nova planilha no Google Sheets.
2. Acesse **Extensões > Apps Script**.
3. Cole o conteúdo de `Code.gs` no editor e salve.
4. Clique em **Implantar > Nova implantação > App da Web**.
5. Em **Quem pode acessar**, selecione **Qualquer pessoa** e confirme a implantação.
6. Copie a URL gerada e cole na constante `URL_SCRIPT` no `index.html`.
