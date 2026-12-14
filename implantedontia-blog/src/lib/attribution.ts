const STORAGE_KEY = 'implante_real_attribution';

export interface AttributionData {
  entry_url: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  source_post_slug: string;
}

export function initAttribution() {
  if (typeof window === 'undefined') return;
  const existing = sessionStorage.getItem(STORAGE_KEY);
  const params = new URLSearchParams(window.location.search);

  if (!existing) {
    const initial: AttributionData = {
      entry_url: window.location.href,
      referrer: document.referrer || '',
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_term: params.get('utm_term') || '',
      utm_content: params.get('utm_content') || '',
      source_post_slug: params.get('origem') || '',
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  } else if (params.get('origem')) {
    setSourcePostSlug(params.get('origem') || '');
  }
}

export function setSourcePostSlug(slug: string) {
  if (typeof window === 'undefined' || !slug) return;
  const current = getAttribution();
  current.source_post_slug = slug;
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(current));
}

export function getAttribution(): AttributionData {
  if (typeof window === 'undefined') {
    return {
      entry_url: '',
      referrer: '',
      utm_source: '',
      utm_medium: '',
      utm_campaign: '',
      utm_term: '',
      utm_content: '',
      source_post_slug: '',
    };
  }
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) {
    initAttribution();
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}') as AttributionData;
  }
  return JSON.parse(raw) as AttributionData;
}
