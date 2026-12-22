# Qualifica Leads + Agendamento (Regulariza SP)

Página minimalista de qualificação de leads (uma pergunta por vez, respondida por botões) com agendamento direto no Google Agenda e registro automático no Google Planilhas.

---

## Passo 1: Configurar Planilha e Google Apps Script

1. Acesse [Google Sheets](https://sheets.google.com) e crie uma nova planilha (ex.: `Leads Regulariza SP`).
2. No menu superior, clique em **Extensões > Apps Script**.
3. Apague o código padrão e cole todo o conteúdo do arquivo `apps-script/Code.gs`.
4. Clique em **Salvar** (ícone de disquete).
5. Clique em **Implantar > Nova implantação**.
6. Em **Tipo**, escolha **App da Web**.
7. Configure:
   - **Executar como**: `Eu (seu e-mail)`
   - **Quem tem acesso**: `Qualquer pessoa`
8. Clique em **Implantar**, autorize as permissões da Planilha e do Google Agenda e **copie a URL do App da Web** gerada.

---

## Passo 2: Editar o `src/config.ts`

Abra `src/config.ts` e ajuste apenas o que precisar:
- `marca`: nome, logo, cores e degradê.
- `perguntas`: adicione, remova ou reordene perguntas livremente.
- `agenda`: defina dias da semana, horários de atendimento, duração, intervalo e feriados.
- `integracoes.appsScriptUrl`: cole a URL copiada no Passo 1.
- `integracoes.whatsappEmpresa`: coloque seu número com DDI + DDD (ex.: `5511999999999`).

---

## Passo 3: Publicar na Cloudflare Pages (via GitHub)

1. Suba este repositório para o GitHub.
2. Acesse o painel da **Cloudflare > Workers & Pages > Create > Pages > Connect to Git**.
3. Selecione o repositório e configure:
   - **Root directory**: `qualifica-leads`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Clique em **Save and Deploy**.

---

## Passo 4: Adaptar para outro negócio

Para usar em outro projeto, basta duplicar a pasta `qualifica-leads` e editar apenas o arquivo `src/config.ts`. Veja um exemplo completo de outro segmento em `src/config.exemplo.ts`.
