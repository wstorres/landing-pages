import { useEffect, useState } from 'react';
import { tracking } from '@/config';

const CONSENT_KEY = 'lp_cookie_consent';

export default function TrackingScripts() {
  const hasAnyId = Boolean(
    tracking.metaPixelId || tracking.ga4Id || tracking.gtmId || tracking.googleAdsId
  );

  const [choice, setChoice] = useState<'accepted' | 'rejected' | 'pending'>(() => {
    if (!tracking.requireConsent) return 'accepted';
    const saved = localStorage.getItem(CONSENT_KEY);
    if (saved === 'accepted' || saved === 'rejected') return saved;
    return 'pending';
  });

  useEffect(() => {
    if (!hasAnyId || choice !== 'accepted') return;

    // Google Analytics 4 / Google Ads Remarketing
    const gtagId = tracking.ga4Id || tracking.googleAdsId;
    if (gtagId && !document.getElementById('gtag-script')) {
      const s = document.createElement('script');
      s.id = 'gtag-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${gtagId}`;
      document.head.appendChild(s);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      if (tracking.ga4Id) window.gtag('config', tracking.ga4Id);
      if (tracking.enableRemarketing && tracking.googleAdsId) {
        window.gtag('config', tracking.googleAdsId);
      }
    }

    // Meta Pixel (Remarketing + Conversões)
    if (tracking.enableRemarketing && tracking.metaPixelId && !document.getElementById('fb-pixel')) {
      const s = document.createElement('script');
      s.id = 'fb-pixel';
      s.innerHTML = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${tracking.metaPixelId}');fbq('track','PageView');`;
      document.head.appendChild(s);
    }
  }, [hasAnyId, choice]);

  const handleChoice = (next: 'accepted' | 'rejected') => {
    localStorage.setItem(CONSENT_KEY, next);
    setChoice(next);
  };

  if (!tracking.enableCookieBanner || !hasAnyId || choice !== 'pending') return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-16 left-4 right-4 z-50 mx-auto flex max-w-4xl flex-col items-center justify-between gap-3 rounded-full border border-white/20 bg-slate-900/55 px-5 py-2 text-xs text-white shadow-xl backdrop-blur-xl sm:bottom-4 sm:flex-row"
    >
      <p className="truncate text-slate-100 drop-shadow-sm">
        {tracking.cookieBannerText}{' '}
        {tracking.cookiesPolicyUrl && (
          <a
            href={tracking.cookiesPolicyUrl}
            className="font-semibold text-[#D4A017] underline decoration-[#D4A017]/60 underline-offset-2 transition-colors hover:text-[#EAB308]"
          >
            Política de Cookies
          </a>
        )}
      </p>
      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice('rejected')}
          className="rounded-full border border-white/25 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-100 transition-all hover:bg-white/15"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="rounded-full bg-white px-3.5 py-1 text-[11px] font-bold text-slate-900 shadow-sm transition-all hover:bg-slate-100"
        >
          Aceitar
        </button>
      </div>
    </div>
  );
}
