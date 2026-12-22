# Contrato de Integração de Leads — `template-cab-v2`

## Endpoint Esperado
- **Variável**: `VITE_LEAD_API_URL` (método `POST`, `Content-Type: application/json`).
- Enquanto `VITE_LEAD_API_URL` estiver vazia, o formulário informa que a captura aguarda a configuração da API central e oferece o botão de WhatsApp (quando configurado).

## Payload Enviado (`src/lib/leads.ts`)
```json
{
  "lp_id": "juventus-barbearia-pirituba",
  "project_id": "template-cab-v2",
  "form_version": "1.0.0",
  "submitted_at": "2026-12-22T19:00:00.000Z",
  "data": {
    "name": "Nome do cliente",
    "whatsapp": "(11) 99999-9999",
    "email": "opcional@exemplo.com",
    "service": "Corte masculino"
  },
  "origin": {
    "utm_source": "...",
    "utm_medium": "...",
    "utm_campaign": "...",
    "landing_url": "...",
    "referrer": "...",
    "first_seen_at": "..."
  }
}
```

## Eventos de Rastreamento (`src/lib/tracking.ts`)
`page_view`, `cta_click`, `whatsapp_click`, `form_start`, `form_submit`, `lead_created`, `conversion`.
Nenhum dado pessoal (nome, WhatsApp, e-mail) é enviado nos eventos de analytics.
