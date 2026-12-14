# Contrato de Integração — API Central de Leads (`engenharia-led`)

Este documento descreve o contrato esperado entre a Landing Page `engenharia-led` e a **API central da plataforma** (Free First).

## Endpoint esperado
- **Variável de ambiente / config**: `VITE_LEAD_API_URL` (ou `LEAD_API_URL` em `src/config.ts`)
- **Método**: `POST`
- **Content-Type**: `application/json`

## Payload enviado pela LP
```json
{
  "lp_id": "engenharia-led",
  "project": "engenharia-led",
  "form_version": "2.0",
  "fields": {
    "nome": "Nome do visitante",
    "telefone": "(11) 99999-9999",
    "email": "email@empresa.com.br",
    "situacao": "Projeto de Engenharia Elétrica",
    "cidade": "São Paulo - Brás"
  },
  "service_interest": "Projeto de Engenharia Elétrica",
  "converted_at": "2026-12-13T16:15:00.000Z",
  "landing_url": "https://...",
  "referrer": "https://...",
  "utm_source": "",
  "utm_medium": "",
  "utm_campaign": "",
  "utm_term": "",
  "utm_content": ""
}
```

## Respostas esperadas
- **Sucesso (`200` / `201`)**: `{ "ok": true, "lead_id": "..." }` — só então a LP exibe sucesso e dispara `lead_created`.
- **Erro (`4xx` / `5xx`)**: `{ "ok": false, "error": "Mensagem" }` — a LP preserva os campos e oferece contato alternativo via WhatsApp.

## Segurança
- A associação entre `lp_id` e organização proprietária deve ser validada no servidor (nunca confiar em `organization_id` enviado pelo navegador).
- Nenhuma chave `service_role` ou segredo administrativo deve existir no frontend.
