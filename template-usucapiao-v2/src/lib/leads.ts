import { LEAD_API_URL, LEAD_SHEET_URL, LP_ID, formConfig } from '@/config';
import { readConsent } from '@/lib/tracking';

export interface LeadPayload {
  [key: string]: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  pendingIntegration?: boolean;
  error?: string;
}

export interface UtmOriginData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  landing_url: string;
  referrer: string;
  first_touch_at: string;
}

const UTM_SESSION_KEY = 'lp_utm_first_touch';
const UTM_COOKIE_KEY = 'lp_utm_ft';

function parseCurrentUtms(): UtmOriginData {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_term: params.get('utm_term') || '',
    utm_content: params.get('utm_content') || '',
    landing_url: window.location.href,
    referrer: document.referrer || '',
    first_touch_at: new Date().toISOString(),
  };
}

/**
 * Captura UTMs e origem no primeiro contato da sessão.
 * Cookie persistente só é gravado após consentimento de análise/marketing.
 */
export function captureUtmParams(): UtmOriginData {
  try {
    const existing = sessionStorage.getItem(UTM_SESSION_KEY);
    if (existing) {
      return JSON.parse(existing) as UtmOriginData;
    }
  } catch {
    // ignore storage errors
  }

  const data = parseCurrentUtms();

  try {
    sessionStorage.setItem(UTM_SESSION_KEY, JSON.stringify(data));
  } catch {
    // ignore storage errors
  }

  const consent = readConsent();
  if (consent && (consent.analytics || consent.marketing)) {
    try {
      const encoded = encodeURIComponent(JSON.stringify(data));
      document.cookie = `${UTM_COOKIE_KEY}=${encoded}; path=/; max-age=2592000; SameSite=Lax`;
    } catch {
      // ignore cookie errors
    }
  }

  return data;
}

function normalizeWhatsApp(value: string): string {
  const digits = value.replace(/\D/g, '');
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith('55')) {
    return digits.slice(2);
  }
  return digits;
}

function getUrlUtms(): Record<string, string> {
  const utms: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  params.forEach((val, key) => {
    if (key.startsWith('utm_')) {
      utms[key] = val;
    }
  });
  return utms;
}

export function sendLeadToSheet(data: LeadPayload, honeypot = ''): void {
  if (!LEAD_SHEET_URL) return;

  const respostas: Record<string, { label: string }> = {
    origem: { label: 'template-reg-v2' },
  };
  if (data.situacao) respostas.situacao = { label: data.situacao };
  if (data.email) respostas.email = { label: data.email };

  const payload = {
    action: 'save_lead',
    leadId: `lp_${Date.now()}`,
    nome: (data.nome || '').trim(),
    whatsapp: normalizeWhatsApp(data.whatsapp || data.telefone || ''),
    pontuacao: '',
    classificacao: 'Formulário da landing',
    respostas,
    utms: getUrlUtms(),
    honeypot,
  };

  try {
    fetch(LEAD_SHEET_URL, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    })
      .then(async (res) => {
        const json = await res.json().catch(() => null);
        console.log('[lead-sheet]', { ok: json?.ok ?? res.ok, error: json?.error });
      })
      .catch(() => {
        console.log('[lead-sheet]', { ok: false, error: 'network_error' });
      });
  } catch {
    console.log('[lead-sheet]', { ok: false, error: 'request_error' });
  }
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

  const utms = captureUtmParams();

  const payload = {
    lp_id: LP_ID,
    project: 'engenharia-led',
    form_version: formConfig.version,
    fields: data,
    service_interest: data.situacao || '',
    converted_at: new Date().toISOString(),
    ...utms,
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
