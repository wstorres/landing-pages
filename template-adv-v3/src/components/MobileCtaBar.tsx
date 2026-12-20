import { MessageCircle } from 'lucide-react';
import { whatsapp } from '@/config';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { LandingConfig } from '@/types/landing';

interface MobileCtaBarProps {
  landing: LandingConfig;
}

export default function MobileCtaBar({ landing }: MobileCtaBarProps) {
  const whatsappUrl = buildWhatsAppUrl(whatsapp.messages.mobileBar, {
    area: landing.areaName,
  });

  const scrollToQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={scrollToQuiz}
          className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-800"
        >
          Analisar caso
        </button>
        <a
          href={whatsappUrl}
          target={whatsappUrl === '#quiz' ? undefined : '_blank'}
          rel={whatsappUrl === '#quiz' ? undefined : 'noopener noreferrer'}
          onClick={() =>
            trackEvent('whatsapp_click', { origin: 'mobile_bar', area: landing.slug })
          }
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-700"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
