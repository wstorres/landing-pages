import { tracking } from '@/config';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackLeadEvent() {
  if (tracking.metaPixelId && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead');
  }
  if (tracking.googleTagId && typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead');
  }
}
