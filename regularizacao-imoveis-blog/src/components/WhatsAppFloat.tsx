import { useEffect, useState } from 'react';
import { WHATSAPP_MESSAGES } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';

export default function WhatsAppFloat() {
  const [showBubble, setShowBubble] = useState(false);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (interacted) return;
    const timer = window.setTimeout(() => setShowBubble(true), 5000);
    return () => clearTimeout(timer);
  }, [interacted]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
      {showBubble && !interacted && (
        <span className="hidden rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-marca shadow-lg sm:inline-block">
          Fale com a gente
        </span>
      )}
      <a
        href={buildWhatsAppUrl(WHATSAPP_MESSAGES.floating)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          setInteracted(true);
          setShowBubble(false);
          trackEvent('whatsapp_click', { location: 'floating' });
        }}
        aria-label="Falar pelo WhatsApp"
        className={`relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-600 ${
          !interacted ? 'animate-wa-wobble' : ''
        }`}
      >
        {!interacted && (
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-30" />
        )}
        <svg viewBox="0 0 24 24" fill="currentColor" className="relative h-7 w-7" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-1.984 1.422-.516.078-1.156.109-1.875-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.297 1.688 2.109 1.156 1.031 2.125 1.359 2.438 1.516.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
        </svg>
      </a>
    </div>
  );
}
