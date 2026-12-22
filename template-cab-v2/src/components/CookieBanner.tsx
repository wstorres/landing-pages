import { useEffect, useState } from 'react'
import { tracking } from '../config.ts'
import { getStoredConsent, saveConsent } from '../lib/tracking.ts'

interface CookieBannerProps {
  forceOpen?: boolean
  onClose?: () => void
}

export function CookieBanner({ forceOpen = false, onClose }: CookieBannerProps) {
  const [visible, setVisible] = useState(false)
  const [showPrefs, setShowPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)

  useEffect(() => {
    if (!tracking.enableCookieBanner) return
    const stored = getStoredConsent()
    if (!stored || forceOpen) {
      setVisible(true)
      if (stored) {
        setAnalytics(stored.analytics)
        setMarketing(stored.marketing)
      }
    }
  }, [forceOpen])

  if (!visible) return null

  function handleAcceptAll() {
    saveConsent({ necessary: true, analytics: true, marketing: true })
    setVisible(false)
    onClose?.()
  }

  function handleRejectAll() {
    saveConsent({ necessary: true, analytics: false, marketing: false })
    setVisible(false)
    onClose?.()
  }

  function handleSavePrefs() {
    saveConsent({ necessary: true, analytics, marketing })
    setVisible(false)
    setShowPrefs(false)
    onClose?.()
  }

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-4xl rounded-2xl border border-border bg-light-bg p-5 shadow-xl"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-text-muted">
          <p className="font-semibold text-text">Sua privacidade</p>
          <p className="mt-1">
            {tracking.cookieBannerText}{' '}
            <a
              href={tracking.cookiesPolicyUrl}
              className="font-medium text-accent-text underline"
            >
              Saiba mais
            </a>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowPrefs((prev) => !prev)}
            className="min-h-[44px] rounded-full border border-border px-4 py-2 text-xs font-semibold uppercase tracking-wide text-text transition hover:bg-card-bg"
          >
            Preferências
          </button>
          <button
            type="button"
            onClick={handleRejectAll}
            className="min-h-[44px] rounded-full border border-border px-4 py-2 text-xs font-semibold uppercase tracking-wide text-text transition hover:bg-card-bg"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="min-h-[44px] rounded-full bg-button px-5 py-2 text-xs font-bold uppercase tracking-wide text-text-on-dark transition hover:bg-button-hover"
          >
            Aceitar
          </button>
        </div>
      </div>

      {showPrefs && (
        <div className="mt-4 border-t border-border pt-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="flex items-start gap-2 rounded-lg bg-card-bg p-3 text-xs">
              <input type="checkbox" checked disabled className="mt-0.5" />
              <span>
                <strong className="block text-text">Necessários</strong>
                <span className="text-text-muted">Essenciais para o funcionamento da página</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-2 rounded-lg bg-card-bg p-3 text-xs">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                <strong className="block text-text">Análise (GA4)</strong>
                <span className="text-text-muted">Métricas anônimas de navegação</span>
              </span>
            </label>
            <label className="flex cursor-pointer items-start gap-2 rounded-lg bg-card-bg p-3 text-xs">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                <strong className="block text-text">Marketing</strong>
                <span className="text-text-muted">Remarketing e mensuração de anúncios</span>
              </span>
            </label>
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleSavePrefs}
              className="min-h-[44px] rounded-full bg-button px-5 py-2 text-xs font-bold uppercase tracking-wide text-text-on-dark transition hover:bg-button-hover"
            >
              Salvar preferências
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
