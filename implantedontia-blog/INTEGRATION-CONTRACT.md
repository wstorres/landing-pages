# Contrato de Integração — API Central (`implantedontia-blog`)

## Endpoint esperado
- `VITE_LEAD_API_URL` (`POST`, `Content-Type: application/json`)

## Payload enviado pelo blog
```json
{
  "lp_id": "implantedontia-blog-v2",
  "project": "implantedontia-blog",
  "form_version": "2.0",
  "fields": {
    "nome": "Nome",
    "telefone": "(11) 99999-9999",
    "email": "",
    "situacao": "Implante dentário unitário"
  },
  "service_interest": "Implante dentário unitário",
  "converted_at": "2026-12-14T01:00:00.000Z",
  "source_type": "contact_page",
  "source_post_slug": "",
  "page_path": "/contato",
  "landing_url": "https://...",
  "referrer": "",
  "utm_source": "",
  "utm_medium": "",
  "utm_campaign": "",
  "utm_term": "",
  "utm_content": ""
}
```
