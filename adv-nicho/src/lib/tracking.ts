// Módulo de tracking / remarketing — só injeta scripts públicos
// quando o ID correspondente está configurado em TRACKING (config.ts).
// Nenhum dado pessoal (nome, telefone, e-mail) é enviado a eventos:
// apenas ações de página e conversão genéricas.

import { TRACKING, LP_ID } from '@/config';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

let gtagInjected = false;
let metaInjected = false;

export function initTracking(): void {
  if (typeof window === 'undefined') return;

  if (TRACKING.gtagId && !gtagInjected) {
    gtagInjected = true;
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${TRACKING.gtagId}`;
    document.head.appendChild(script);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', TRACKING.gtagId);
  }

  if (TRACKING.metaPixelId && !metaInjected) {
    metaInjected = true;
    const fbqFn: Window['fbq'] = (...args: unknown[]) => {
      (fbqFn as unknown as { queue: unknown[] }).queue.push(args);
    };
    (fbqFn as unknown as { queue: unknown[] }).queue = [];
    window.fbq = fbqFn;
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
    window.fbq('init', TRACKING.metaPixelId);
    window.fbq('track', 'PageView');
  }
}

// Evento genérico de conversão — SEM dados pessoais na payload.
export function trackConversion(eventId: string): void {
  if (typeof window === 'undefined') return;
  const payload = { lp_id: LP_ID, event_id: eventId };
  if (window.gtag) window.gtag('event', 'generate_lead', payload);
  if (window.fbq) window.fbq('track', 'Lead', payload);
}
