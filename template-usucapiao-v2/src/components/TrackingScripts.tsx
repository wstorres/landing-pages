import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { tracking } from '@/config';
import { captureUtmParams } from '@/lib/leads';
import {
  ConsentPreferences,
  OPEN_COOKIE_PREFS_EVENT,
  applyConsentModeV2,
  hasAnyTrackingId,
  initConsentModeV2Default,
  readConsent,
  saveConsent,
  trackEvent,
} from '@/lib/tracking';

export default function TrackingScripts() {
  const hasAnyId = hasAnyTrackingId();
  const [prefs, setPrefs] = useState<ConsentPreferences | null>(() => readConsent());
  const [showPrefs, setShowPrefs] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftMarketing, setDraftMarketing] = useState(false);

  // Captura UTMs no primeiro contato e inicia Consent Mode v2 com padrão negado
  useEffect(() => {
    captureUtmParams();
    if (tracking.ga4Id || tracking.googleAdsId || tracking.gtmId) {
      initConsentModeV2Default();
    }
    const existing = readConsent();
    if (existing) {
      applyConsentModeV2(existing);
    }
  }, []);

  // Permite reabrir preferências pelo link "Gerenciar cookies" no rodapé
  useEffect(() => {
    const onOpen = () => {
      const current = readConsent();
      setDraftAnalytics(Boolean(current?.analytics));
      setDraftMarketing(Boolean(current?.marketing));
      setShowPrefs(true);
    };
    window.addEventListener(OPEN_COOKIE_PREFS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_COOKIE_PREFS_EVENT, onOpen);
  }, []);

  // Carrega scripts apenas quando houver ID e consentimento da categoria correspondente
  useEffect(() => {
    if (!hasAnyId || !prefs) return;

    applyConsentModeV2(prefs);

    // Google Tag Manager (se houver GTM ID e algum aceite)
    if (
      tracking.gtmId &&
      (prefs.analytics || prefs.marketing) &&
      !document.getElementById('gtm-script')
    ) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      const s = document.createElement('script');
      s.id = 'gtm-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${tracking.gtmId}`;
      document.head.appendChild(s);
    }

    // Google Analytics 4 / Google Ads (Consent Mode v2)
    const allowGtag =
      (prefs.analytics && Boolean(tracking.ga4Id)) ||
      (prefs.marketing && Boolean(tracking.googleAdsId));
    const primaryGtagId = tracking.ga4Id || tracking.googleAdsId;

    if (allowGtag && primaryGtagId && !document.getElementById('gtag-script')) {
      const s = document.createElement('script');
      s.id = 'gtag-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`;
      document.head.appendChild(s);

      window.dataLayer = window.dataLayer || [];
      if (typeof window.gtag !== 'function') {
        window.gtag = function gtag(...args: unknown[]) {
          window.dataLayer?.push(args);
        };
      }
      window.gtag('js', new Date());
      if (prefs.analytics && tracking.ga4Id) {
        window.gtag('config', tracking.ga4Id);
      }
      if (prefs.marketing && tracking.enableRemarketing && tracking.googleAdsId) {
        window.gtag('config', tracking.googleAdsId);
      }
      trackEvent('page_view');
    }

    // Meta Pixel (categoria: marketing + remarketing)
    if (
      prefs.marketing &&
      tracking.enableRemarketing &&
      tracking.metaPixelId &&
      !document.getElementById('fb-pixel')
    ) {
      const s = document.createElement('script');
      s.id = 'fb-pixel';
      s.innerHTML = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('consent','grant');fbq('init','${tracking.metaPixelId}');fbq('track','PageView');`;
      document.head.appendChild(s);
    }
  }, [hasAnyId, prefs]);

  const handleSave = (analytics: boolean, marketing: boolean) => {
    const next = saveConsent({ analytics, marketing });
    setPrefs(next);
    setShowPrefs(false);
    // Atualiza cookies de UTM se o usuário acabou de aceitar
    if (analytics || marketing) {
      captureUtmParams();
    }
  };

  const showBanner = tracking.enableCookieBanner && hasAnyId && prefs === null && !showPrefs;

  return (
    <>
      {showBanner && (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed bottom-16 left-4 right-4 z-50 mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 rounded-2xl border border-white/15 bg-slate-900/50 px-4 py-1.5 text-[11px] text-white shadow-lg backdrop-blur-md sm:bottom-3 sm:flex-row sm:rounded-full sm:py-1"
        >
          <p className="text-center text-slate-100/95 drop-shadow-sm sm:text-left">
            {tracking.cookieBannerText}{' '}
            {tracking.cookiesPolicyUrl && (
              <a
                href={tracking.cookiesPolicyUrl}
                className="font-semibold text-destaque underline decoration-destaque/60 underline-offset-2 transition-colors hover:text-botao-hover"
              >
                Política de Privacidade e Cookies
              </a>
            )}
          </p>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setDraftAnalytics(false);
                setDraftMarketing(false);
                setShowPrefs(true);
              }}
              className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-100 transition-all hover:bg-white/15"
            >
              Preferências
            </button>
            <button
              type="button"
              onClick={() => handleSave(false, false)}
              className="rounded-full border border-white/20 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium text-slate-100 transition-all hover:bg-white/15"
            >
              Recusar
            </button>
            <button
              type="button"
              onClick={() => handleSave(true, true)}
              className="rounded-full bg-white/95 px-3 py-0.5 text-[10px] font-bold text-slate-900 shadow-sm transition-all hover:bg-white"
            >
              Aceitar
            </button>
          </div>
        </div>
      )}

      {showPrefs && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preferências de cookies"
          onClick={() => setShowPrefs(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 text-slate-700 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowPrefs(false)}
              aria-label="Fechar preferências"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-marca">Preferências de cookies</h3>
            <p className="mt-1 text-xs text-slate-500">
              Escolha quais categorias de cookies você autoriza. Cookies não essenciais só são ativados após o seu aceite.
            </p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-800">Necessários</p>
                  <p className="text-xs text-slate-500">
                    Essenciais para o funcionamento da página e registro da sua escolha de cookies.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  Sempre ativo
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-800">Análise (GA4)</p>
                  <p className="text-xs text-slate-500">
                    Ajuda a entender como os visitantes navegam pela página, sem dados pessoais.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-destaque focus:ring-destaque"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
                <div>
                  <p className="font-semibold text-slate-800">Marketing e remarketing</p>
                  <p className="text-xs text-slate-500">
                    Permite medir conversões e campanhas (Meta Pixel e Google Ads).
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftMarketing}
                  onChange={(e) => setDraftMarketing(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-destaque focus:ring-destaque"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => handleSave(false, false)}
                className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Recusar tudo
              </button>
              <button
                type="button"
                onClick={() => handleSave(draftAnalytics, draftMarketing)}
                className="rounded-lg bg-botao px-4 py-2 text-xs font-bold text-white hover:bg-botao-hover"
              >
                Salvar preferências
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
