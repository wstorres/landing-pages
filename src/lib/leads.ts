// Biblioteca de envio de leads para o destino escolhido em src/config.ts.
// Adaptadores: webhook, googleSheets, hubspot e whatsappOnly.

export type LeadDestinationType = 'webhook' | 'googleSheets' | 'hubspot' | 'whatsappOnly';

export interface LeadData {
  nome: string;
  telefone: string;
  email: string;
  situacao: string;
}

export interface LeadResult {
  ok: boolean;
}

// Monta o pacote completo do lead: dados + data/hora, página de origem e UTMs
export function montarPayload(lead: LeadData) {
  const params = new URLSearchParams(window.location.search);
  return {
    ...lead,
    dataHora: new Date().toISOString(),
    paginaOrigem: window.location.href,
    utmSource: params.get('utm_source') || '',
    utmMedium: params.get('utm_medium') || '',
    utmCampaign: params.get('utm_campaign') || '',
  };
}

// Google Apps Script exige envio simples; text/plain evita bloqueio de CORS
async function postJson(url: string, payload: unknown, textPlain = false) {
  const headers: Record<string, string> = {};
  let body: string;
  if (textPlain) {
    body = JSON.stringify(payload); // sem header Content-Type (text/plain implícito)
  } else {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(payload);
  }
  const resposta = await fetch(url, { method: 'POST', headers, body });
  return resposta.ok;
}

// HubSpot Forms API v3: endpoint público, aceita qualquer origem
async function enviarHubSpot(lead: LeadData, portalId: string, formGuid: string) {
  const url = `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formGuid}`;
  const resposta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fields: [
        { objectTypeId: '0-1', name: 'firstname', value: lead.nome },
        { objectTypeId: '0-1', name: 'phone', value: lead.telefone },
        ...(lead.email ? [{ objectTypeId: '0-1', name: 'email', value: lead.email }] : []),
        { objectTypeId: '0-1', name: 'hs_lead_status', value: 'NEW' },
      ],
      context: { pageUri: window.location.href, pageName: document.title },
      legalConsentOptions: {
        consentToProcess: true,
        text: 'Consentimento para contato sobre regularização de imóvel.',
      },
    }),
  });
  return resposta.ok;
}

// Envia o lead para o destino configurado. Nunca lança erro: devolve ok true/false.
export async function enviarLead(lead: LeadData, destino: {
  type: LeadDestinationType;
  webhookUrl: string;
  googleSheetsUrl: string;
  hubspotPortalId: string;
  hubspotFormGuid: string;
}): Promise<LeadResult> {
  const payload = montarPayload(lead);
  try {
    switch (destino.type) {
      case 'webhook':
        if (!destino.webhookUrl) return { ok: false };
        return { ok: await postJson(destino.webhookUrl, payload) };

      case 'googleSheets':
        if (!destino.googleSheetsUrl) return { ok: false };
        return { ok: await postJson(destino.googleSheetsUrl, payload, true) };

      case 'hubspot':
        if (!destino.hubspotPortalId || !destino.hubspotFormGuid) return { ok: false };
        return { ok: await enviarHubSpot(lead, destino.hubspotPortalId, destino.hubspotFormGuid) };

      case 'whatsappOnly':
        // Sem envio externo: o sucesso vem direto e o visitante segue no WhatsApp
        return { ok: true };

      default:
        return { ok: false };
    }
  } catch {
    // Erro de rede, CORS, webhook fora do ar… tratamos como falha amigável
    return { ok: false };
  }
}
