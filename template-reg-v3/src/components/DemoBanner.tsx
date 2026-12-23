import { BRAND_NAME } from '@/config';
import { DEMO_BANNER } from '@/demo-banner.config';

export default function DemoBanner() {
  if (!DEMO_BANNER.enabled) return null;

  const msg = DEMO_BANNER.message.replace('{marca}', BRAND_NAME);

  const href = `https://wa.me/${DEMO_BANNER.whatsappNumber}?text=${encodeURIComponent(msg)}`;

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
        className="rounded-full px-4 py-1 font-semibold cursor-pointer"
        style={{
          backgroundColor: DEMO_BANNER.buttonColor,
          color: '#111827',
        }}
      >
        {DEMO_BANNER.ctaLabel}
      </a>
    </div>
  );
}