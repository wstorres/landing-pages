import { MessageCircle } from 'lucide-react';
import { whatsapp } from '@/config';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { LandingConfig } from '@/types/landing';

interface WhatsAppFloatProps {
  landing: LandingConfig;
}

export default function WhatsAppFloat({ landing }: WhatsAppFloatProps) {
  const whatsappUrl = buildWhatsAppUrl(whatsapp.messages.floating, {
    area: landing.areaName,
  });

  if (whatsappUrl === '#quiz') return null;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      onClick={() =>
        trackEvent('whatsapp_click', { origin: 'floating', area: landing.slug })
      }
      className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-xl transition hover:scale-105 hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 md:flex"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
