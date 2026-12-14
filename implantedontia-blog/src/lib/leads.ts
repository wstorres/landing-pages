import { FORM_CONFIG, LEAD_API_URL, LP_ID } from '@/config';
import { getAttribution } from './attribution';

export interface LeadSubmitResult {
  ok: boolean;
  pendingIntegration?: boolean;
  error?: string;
}

export async function submitLead(
  fields: Record<string, string>,
  pagePath: string
): Promise<LeadSubmitResult> {
  if (!LEAD_API_URL) {
    return {
      ok: false,
      pendingIntegration: true,
      error:
        'A captura automática está aguardando configuração da API central. Utilize o botão de WhatsApp abaixo para falar conosco.',
    };
  }

  const attr = getAttribution();
  const payload = {
    lp_id: LP_ID,
    project: 'implantedontia-blog',
    form_version: FORM_CONFIG.version,
    fields,
    service_interest: fields.situacao || '',
    converted_at: new Date().toISOString(),
    source_type: attr.source_post_slug ? 'post_cta' : 'contact_page',
    source_post_slug: attr.source_post_slug || '',
    page_path: pagePath,
    landing_url: attr.entry_url || window.location.href,
    referrer: attr.referrer,
    utm_source: attr.utm_source,
    utm_medium: attr.utm_medium,
    utm_campaign: attr.utm_campaign,
    utm_term: attr.utm_term,
    utm_content: attr.utm_content,
  };

  try {
    const res = await fetch(LEAD_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Não foi possível enviar sua solicitação.',
    };
  }
}
