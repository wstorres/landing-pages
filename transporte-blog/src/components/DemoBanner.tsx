
import { useState } from 'react';
import { BRAND_NAME } from '@/config';
import { DEMO_BANNER } from '@/demoBanner';

export default function DemoBanner() {
  const [open, setOpen] = useState(() => {
    try {
      return sessionStorage.getItem('demoBannerClosed') !== '1';
    } catch {
      return true;
    }
  });

  if (!DEMO_BANNER.enabled || !open) return null;

  const msg =
    DEMO_BANNER.message.replace('{marca}', BRAND_NAME);

  const href = `https://wa.me/${DEMO_BANNER.whatsappNumber}?text=${encodeURIComponent(msg)}`;

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem('demoBannerClosed', '1');
    } catch {
      // Ignora indisponibilidade do sessionStorage
    }
  };

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3 px-4 py-2 text-center text-sm"
      style={{
        backgroundColor: DEMO_BANNER.bgColor,
        color: DEMO_BANNER.textColor,
      }}
    >
      <span>
        {DEMO_BANNER.text} <strong>{DEMO_BANNER.phoneLabel}</strong>
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full px-4 py-1 font-semibold"
        style={{
          backgroundColor: DEMO_BANNER.buttonColor,
          color: '#111827',
        }}
      >
        {DEMO_BANNER.ctaLabel}
      </a>

      <button
        type="button"
        onClick={close}
        aria-label="Fechar aviso"
        className="ml-1 opacity-70 hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
}
