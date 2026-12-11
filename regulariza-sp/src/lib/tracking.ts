// Disparo de eventos de rastreamento (Meta Pixel e Google Tag).
// Os IDs ficam em src/config.ts — os eventos só entram quando preenchidos.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  }
}

// Dispara o evento "Lead" do Meta Pixel, se o Pixel estiver ativo
export function dispararEventoLeadPixel() {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    window.fbq('track', 'Lead');
  }
}

// Dispara o evento de conversão do Google Tag, se ativo
export function dispararEventoLeadGoogle() {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead');
  }
}
