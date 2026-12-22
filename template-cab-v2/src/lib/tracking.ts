import { tracking } from '../config.ts'

export type TrackingEventName =
  | 'page_view'
  | 'cta_click'
  | 'whatsapp_click'
  | 'form_start'
  | 'form_submit'
  | 'lead_created'
  | 'conversion'

export interface ConsentState {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  updatedAt?: string
}

export interface UtmParams {
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
  landing_url: string
  referrer: string
  first_seen_at: string
}

const CONSENT_KEY = 'lp_consent_v1'
const UTM_KEY = 'lp_utm_v1'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function getStoredConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    return raw ? (JSON.parse(raw) as ConsentState) : null
  } catch {
    return null
  }
}

export function saveConsent(consent: ConsentState): void {
  try {
    const payload: ConsentState = {
      ...consent,
      necessary: true,
      updatedAt: new Date().toISOString(),
    }
    localStorage.setItem(CONSENT_KEY, JSON.stringify(payload))
    applyConsent(payload)
  } catch {
    // Ignora erro de storage em navegação privada restrita
  }
}

export function applyConsent(consent: ConsentState): void {
  if (typeof window === 'undefined') return

  if (window.gtag) {
    window.gtag('consent', 'update', {
      analytics_storage: consent.analytics ? 'granted' : 'denied',
      ad_storage: consent.marketing ? 'granted' : 'denied',
      ad_user_data: consent.marketing ? 'granted' : 'denied',
      ad_personalization: consent.marketing ? 'granted' : 'denied',
    })
  }

  if (consent.analytics && tracking.ga4Id) {
    loadGa4(tracking.ga4Id)
  }
  if ((consent.analytics || consent.marketing) && tracking.gtmId) {
    loadGtm(tracking.gtmId)
  }
  if (consent.marketing && tracking.metaPixelId) {
    loadMetaPixel(tracking.metaPixelId)
  }
}

export function initConsentMode(): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>)
    }
  }
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })

  const stored = getStoredConsent()
  if (stored) {
    applyConsent(stored)
  }
}

function loadGa4(ga4Id: string): void {
  if (!ga4Id || document.getElementById('ga4-script')) return
  const script = document.createElement('script')
  script.id = 'ga4-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4Id)}`
  document.head.appendChild(script)
  window.gtag?.('js', new Date())
  window.gtag?.('config', ga4Id, { anonymize_ip: true })
}

function loadGtm(gtmId: string): void {
  if (!gtmId || document.getElementById('gtm-script')) return
  const script = document.createElement('script')
  script.id = 'gtm-script'
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
  document.head.appendChild(script)
}

function loadMetaPixel(pixelId: string): void {
  if (!pixelId || document.getElementById('meta-pixel-script')) return
  const script = document.createElement('script')
  script.id = 'meta-pixel-script'
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)
  if (!window.fbq) {
    window.fbq = function fbq(...args: unknown[]) {
      window.dataLayer?.push({ fbq: args })
    }
  }
  window.fbq('init', pixelId)
  window.fbq('track', 'PageView')
}

export function captureUtms(): UtmParams {
  const fallback: UtmParams = {
    landing_url: typeof window !== 'undefined' ? window.location.href : '',
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    first_seen_at: new Date().toISOString(),
  }
  if (typeof window === 'undefined') return fallback

  try {
    const existing = sessionStorage.getItem(UTM_KEY)
    if (existing) return JSON.parse(existing) as UtmParams

    const params = new URLSearchParams(window.location.search)
    const utms: UtmParams = {
      utm_source: params.get('utm_source') || undefined,
      utm_medium: params.get('utm_medium') || undefined,
      utm_campaign: params.get('utm_campaign') || undefined,
      utm_term: params.get('utm_term') || undefined,
      utm_content: params.get('utm_content') || undefined,
      gclid: params.get('gclid') || undefined,
      landing_url: window.location.href,
      referrer: document.referrer,
      first_seen_at: new Date().toISOString(),
    }
    sessionStorage.setItem(UTM_KEY, JSON.stringify(utms))
    return utms
  } catch {
    return fallback
  }
}

export function trackEvent(
  eventName: TrackingEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return

  const consent = getStoredConsent()
  if (tracking.requireConsent && (!consent || (!consent.analytics && !consent.marketing))) {
    return
  }

  // Nunca enviar dados pessoais em eventos de analytics
  const safeParams = { ...params }
  delete safeParams.name
  delete safeParams.email
  delete safeParams.whatsapp
  delete safeParams.phone
  delete safeParams.cpf

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...safeParams })

  if (consent?.analytics && window.gtag && tracking.ga4Id) {
    window.gtag('event', eventName, safeParams)
  }

  if (consent?.marketing && window.fbq && tracking.metaPixelId) {
    const metaMap: Partial<Record<TrackingEventName, string>> = {
      page_view: 'PageView',
      lead_created: 'Lead',
      whatsapp_click: 'Contact',
    }
    const fbEvent = metaMap[eventName]
    if (fbEvent) {
      window.fbq('track', fbEvent, safeParams)
    }
  }
}
