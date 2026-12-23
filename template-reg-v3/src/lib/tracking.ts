import { LP_ID, tracking } from '@/config';

export type TrackingEventName =
  | 'page_view'
  | 'cta_click'
  | 'whatsapp_click'
  | 'form_start'
  | 'form_submit'
  | 'lead_created'
  | 'conversion';

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

export const CONSENT_STORAGE_KEY = 'lp_cookie_consent';
export const OPEN_COOKIE_PREFS_EVENT = 'lp:open-cookie-preferences';

const PII_BLOCKLIST = new Set([
  'nome',
  'name',
  'cpf',
  'cnpj',
  'rg',
  'telefone',
  'phone',
  'whatsapp',
  'celular',
  'email',
  'e-mail',
  'endereco',
  'address',
  'situacao',
  'mensagem',
  'message',
]);

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function hasAnyTrackingId(): boolean {
  return Boolean(
    tracking.ga4Id ||
      tracking.gtmId ||
      tracking.googleAdsId ||
      tracking.metaPixelId
  );
}

export function readConsent(): ConsentPreferences | null {
  if (!tracking.requireConsent) {
    return {
      necessary: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    if (raw === 'accepted') {
      return {
        necessary: true,
        analytics: true,
        marketing: true,
        updatedAt: new Date().toISOString(),
      };
    }
    if (raw === 'rejected') {
      return {
        necessary: true,
        analytics: false,
        marketing: false,
        updatedAt: new Date().toISOString(),
      };
    }
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveConsent(prefs: { analytics: boolean; marketing: boolean }): ConsentPreferences {
  const full: ConsentPreferences = {
    necessary: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
  } catch {
    // ignore storage errors
  }
  applyConsentModeV2(full);
  return full;
}

export function openCookiePreferences(): void {
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFS_EVENT));
}

export function initConsentModeV2Default(): void {
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500,
  });
}

export function applyConsentModeV2(prefs: ConsentPreferences): void {
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
      ad_storage: prefs.marketing ? 'granted' : 'denied',
      ad_user_data: prefs.marketing ? 'granted' : 'denied',
      ad_personalization: prefs.marketing && tracking.enableRemarketing ? 'granted' : 'denied',
    });
  }
  if (typeof window.fbq === 'function') {
    window.fbq('consent', prefs.marketing ? 'grant' : 'revoke');
  }
}

function sanitizeMetadata(metadata?: Record<string, string>): Record<string, string> {
  if (!metadata) return {};
  const clean: Record<string, string> = {};
  for (const [key, value] of Object.entries(metadata)) {
    const lower = key.toLowerCase();
    if (PII_BLOCKLIST.has(lower)) continue;
    if (typeof value !== 'string') continue;
    clean[key] = value.slice(0, 120);
  }
  return clean;
}

/**
 * Registra eventos padronizados sem enviar dados pessoais (PII)
 * e respeitando o consentimento por categoria.
 */
export function trackEvent(eventName: TrackingEventName, metadata?: Record<string, string>) {
  const consent = readConsent();
  if (tracking.requireConsent && !consent) return;

  const allowAnalytics = Boolean(consent?.analytics);
  const allowMarketing = Boolean(consent?.marketing);

  const safePayload = {
    lp_id: LP_ID,
    ...sanitizeMetadata(metadata),
  };

  // GA4 (categoria: análise)
  if (allowAnalytics && tracking.ga4Id && typeof window.gtag === 'function') {
    const ga4Name = eventName === 'lead_created' ? 'generate_lead' : eventName;
    window.gtag('event', ga4Name, safePayload);
  }

  // Google Ads (categoria: marketing)
  if (
    allowMarketing &&
    eventName === 'conversion' &&
    tracking.googleAdsId &&
    tracking.googleAdsConversionLabel &&
    typeof window.gtag === 'function'
  ) {
    window.gtag('event', 'conversion', {
      send_to: `${tracking.googleAdsId}/${tracking.googleAdsConversionLabel}`,
      ...safePayload,
    });
  }

  // Meta Pixel (categoria: marketing + remarketing)
  if (allowMarketing && tracking.metaPixelId && typeof window.fbq === 'function') {
    if (eventName === 'lead_created' || eventName === 'conversion') {
      window.fbq('track', 'Lead', safePayload);
    } else if (eventName === 'page_view') {
      window.fbq('track', 'PageView', safePayload);
    } else {
      window.fbq('trackCustom', eventName, safePayload);
    }
  }
}
