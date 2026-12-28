import { useEffect, useState } from 'react';
import { floatingWhatsApp, whatsapp } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppFloat() {
  const [showBubble, setShowBubble] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (!floatingWhatsApp.enabled || interacted) return;
    const timer = window.setTimeout(() => setShowBubble(true), 5000);
    return () => clearTimeout(timer);
  }, [interacted]);

  if (!floatingWhatsApp.enabled) return null;

  return (
    <div className="fixed bottom-6 right-5 z-40 hidden items-center gap-3 sm:flex">
      {showBubble && !interacted && (
        <span className="rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-marca shadow-lg">
          {floatingWhatsApp.bubbleText}
        </span>
      )}

      <a
        href={buildWhatsAppUrl(whatsapp.messages.floating)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          setInteracted(true);
          setShowBubble(false);
        }}
        aria-label="Falar pelo WhatsApp"
        className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform hover:scale-105 ${
          !interacted ? 'animate-wa-wobble' : ''
        }`}
      >
        {!interacted && (
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" />
        )}
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  );
}
