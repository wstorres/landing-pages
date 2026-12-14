import { LP_ID, tracking } from '@/config';

export type TrackingEventName =
  | 'page_view'
  | 'cta_click'
  | 'whatsapp_click'
  | 'form_start'
  | 'form_submit'
  | 'lead_created'
  | 'conversion';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Registra eventos padronizados sem enviar dados pessoais (PII).
 */
export function trackEvent(eventName: TrackingEventName, metadata?: Record<string, string>) {
  const safePayload = {
    lp_id: LP_ID,
    ...(metadata || {}),
  };

  if (tracking.ga4Id && typeof window.gtag === 'function') {
    window.gtag('event', eventName, safePayload);
  }

  if (tracking.metaPixelId && typeof window.fbq === 'function') {
    if (eventName === 'lead_created' || eventName === 'conversion') {
      window.fbq('track', 'Lead', safePayload);
    } else {
      window.fbq('trackCustom', eventName, safePayload);
    }
  }
}
