import { LP_ID, TRACKING } from '@/config';

export type BlogTrackingEvent =
  | 'page_view'
  | 'cta_click'
  | 'whatsapp_click'
  | 'form_start'
  | 'form_submit'
  | 'lead_created'
  | 'conversion'
  | 'post_view'
  | 'post_read_75'
  | 'post_cta_click'
  | 'share_click'
  | 'search_used'
  | 'social_click';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(eventName: BlogTrackingEvent, metadata?: Record<string, string>) {
  const safePayload = { lp_id: LP_ID, ...(metadata || {}) };

  if (TRACKING.ga4Id && typeof window.gtag === 'function') {
    window.gtag('event', eventName, safePayload);
  }
  if (TRACKING.metaPixelId && typeof window.fbq === 'function') {
    if (eventName === 'lead_created' || eventName === 'conversion') {
      window.fbq('track', 'Lead', safePayload);
    } else {
      window.fbq('trackCustom', eventName, safePayload);
    }
  }
}
