import { LEAD_API_URL, LP_ID, formConfig } from '@/config';

export interface LeadPayload {
  [key: string]: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  pendingIntegration?: boolean;
  error?: string;
}

function getUtmParams(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_term: params.get('utm_term') || '',
    utm_content: params.get('utm_content') || '',
  };
}

export async function submitLead(data: LeadPayload): Promise<LeadSubmitResult> {
  if (!LEAD_API_URL) {
    return {
      ok: false,
      pendingIntegration: true,
      error:
        'A captura automática está aguardando configuração da API central. Utilize o botão de WhatsApp abaixo para falar conosco imediatamente.',
    };
  }

  const payload = {
    lp_id: LP_ID,
    project: 'engenharia-led',
    form_version: formConfig.version,
    fields: data,
    service_interest: data.situacao || '',
    converted_at: new Date().toISOString(),
    landing_url: window.location.href,
    referrer: document.referrer || '',
    ...getUtmParams(),
  };

  try {
    const res = await fetch(LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Erro HTTP ${res.status}`);
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error:
        err instanceof Error
          ? err.message
          : 'Não foi possível registrar sua solicitação no momento.',
    };
  }
}
