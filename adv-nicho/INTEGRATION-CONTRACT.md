# Contrato de Integração — Captura de Leads

Descreve o contrato entre esta landing page e o backend central de leads.
**Nenhum endpoint, credencial ou resposta aqui é inventado:** enquanto
`LEAD_API_URL` não estiver configurado, a página NÃO simula gravação e NÃO
mostra sucesso falso.

## Endpoint esperado

- **Método:** `POST`
- **URL:** valor de `LEAD_API_URL` (ou `VITE_LEAD_API_URL`), definido por ambiente
- **Content-Type:** `application/json`
- **Corpo:** JSON utf-8

## JSON enviado

```json
{
  "lp_id": "lp-adv-landingpagepro-597-v1",
  "projeto": "lp-adv-landingpagepro-597-v1",
  "dados_visitante": {
    "nome": "Nome do advogado",
    "area": "Direito de Família",
    "whatsapp": "(11) 99999-9999"
  },
  "servico_interesse": "Direito de Família",
  "data_hora": "2026-12-18T12:00:00.000Z",
  "origem": "https://exemplo.pages.dev/",
  "utms": {
    "utm_source": "google",
    "utm_medium": "cpc",
    "utm_campaign": "lp-advogados"
  },
  "referenciador": "https://www.google.com/",
  "versao_formulario": "v1"
}
```

### Campos

| Campo | Tipo | Descrição |
|---|---|---|
| `lp_id` | string | Identificador único desta LP (de `LP_ID`). |
| `projeto` | string | Mesmo valor de `lp_id`, para compatibilidade do contrato. |
| `dados_visitante` | objeto | Campos do formulário conforme `FORM_CONFIG.campos`. |
| `servico_interesse` | string | Valor do campo "Área de Atuação". |
| `data_hora` | string | ISO 8601, UTC. |
| `origem` | string | URL da página sem dados pessoais. |
| `utms` | objeto | Parâmetros `utm_*` da URL, se presentes. Nunca contêm dado pessoal. |
| `referenciador` | string | Header `Referer`, se presente. |
| `versao_formulario` | string | Versão da estrutura do formulário (`v1`). |

## Respostas

### Sucesso (2xx)
O backend confirmou a gravação. A página mostra o estado de sucesso e oferece
continuar pelo WhatsApp (mensagem pronta, sem reenvio de dado na URL).

### Rejeição (4xx/5xx)
A página mostra: "Não foi possível registrar seu contato no momento. Seus dados
NÃO foram gravados." — e preserva os campos, oferecendo o WhatsApp.

### Erro de rede
Mesmo tratamento da rejeição, com texto de conexão.

## Validações do backend (requisitadas)

- Campos obrigatórios presentes; telefone BR com DDD válido.
- Sanitização de strings; tamanho máximo por campo.
- **Identificação da organização no servidor** a partir de credencial
  server-side (ex.: mapeamento de `lp_id`/chave no banco) — nunca confiar em
  dado enviado pelo navegador.
- Tratamento de duplicidade (mesmo WhatsApp + lp_id em janela curta).

## Segurança exigida

- Endpoint seguro (HTTPS) com validação server-side; sem `service_role` ou
  segredos no frontend.
- RLS/deny-by-default caso gravem em banco gerenciado; leitura pública de leads
  é proibida.
- Nenhum dado pessoal em URLs, UTMs, eventos de analytics, logs ou mensagens
  de erro.
- Honeypot no formulário já embutido no cliente; backend deve validar de novo.

## Eventos de tracking (opcionais)

- `generate_lead` (Google) / `Lead` (Meta) disparados só após confirmação do
  backend, com payload contendo apenas `lp_id` e `event_id` — sem dado pessoal.

## Identificação do projeto

Toda requisição carrega `lp_id`. O valor padrão em `src/config.ts` é
`lp-adv-landingpagepro-597-v1` e jamais deve ser copiado para outro projeto.
