import { useEffect, useState } from 'react';
import { tracking } from '@/config';

export default function TrackingScripts() {
  const hasAnyId = Boolean(tracking.metaPixelId || tracking.googleTagId);
  const [consented, setConsented] = useState(!tracking.requireConsent);

  useEffect(() => {
    if (!hasAnyId || !consented) return;

    if (tracking.googleTagId && !document.getElementById('gtag-script')) {
      const s = document.createElement('script');
      s.id = 'gtag-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${tracking.googleTagId}`;
      document.head.appendChild(s);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
      window.gtag('js', new Date());
      window.gtag('config', tracking.googleTagId);
    }
  }, [hasAnyId, consented]);

  if (!hasAnyId || consented) return null;

  return (
    <div className="fixed bottom-16 left-4 right-4 z-50 mx-auto flex max-w-xl items-center justify-between gap-4 rounded-xl bg-marca-escuro p-4 text-xs text-white shadow-xl sm:bottom-6">
      <span>Utilizamos cookies de análise para melhorar sua experiência.</span>
      <button
        type="button"
        onClick={() => setConsented(true)}
        className="shrink-0 rounded-lg bg-botao px-3.5 py-1.5 font-semibold text-white"
      >
        Aceitar
      </button>
    </div>
  );
}
