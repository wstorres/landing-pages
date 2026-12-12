import { leadDestination } from '@/config';

export interface LeadPayload {
  [key: string]: string;
}

function getUtmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
  };
}

export async function submitLead(data: LeadPayload): Promise<{ ok: boolean; error?: string }> {
  const enriched = {
    ...data,
    dataHora: new Date().toISOString(),
    paginaOrigem: window.location.href,
    ...getUtmParams(),
  };

  if (leadDestination.type === 'whatsappOnly') {
    return { ok: true };
  }

  try {
    if (leadDestination.type === 'webhook') {
      if (!leadDestination.webhookUrl) throw new Error('URL do webhook não configurada.');
      const res = await fetch(leadDestination.webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enriched),
      });
      if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
      return { ok: true };
    }

    if (leadDestination.type === 'googleSheets') {
      if (!leadDestination.googleSheetsUrl) throw new Error('URL do Google Sheets não configurada.');
      const res = await fetch(leadDestination.googleSheetsUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(enriched),
      });
      if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
      return { ok: true };
    }

    if (leadDestination.type === 'hubspot') {
      if (!leadDestination.hubspotPortalId || !leadDestination.hubspotFormGuid) {
        throw new Error('Portal ID ou Form GUID do HubSpot não configurados.');
      }
      const fields = Object.entries(enriched).map(([name, value]) => ({ name, value }));
      const url = `https://api.hsforms.com/submissions/v3/integration/submit/${leadDestination.hubspotPortalId}/${leadDestination.hubspotFormGuid}`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields }),
      });
      if (!res.ok) throw new Error(`Erro HubSpot ${res.status}`);
      return { ok: true };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Não foi possível enviar os dados.',
    };
  }
}
