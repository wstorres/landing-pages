import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BRAND_CITY,
  BRAND_NAME,
  HERO_BADGE,
  HERO_IMAGE,
  HERO_ROTATING_PHRASES,
  HERO_ROTATING_STYLE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  heroGradient,
  overlayColor,
  overlayOpacity,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (HERO_ROTATING_PHRASES.length <= 1) return;
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const bgGradient = heroGradient.enabled
    ? `linear-gradient(${heroGradient.direction}, ${heroGradient.from}, ${heroGradient.via}, ${heroGradient.to})`
    : undefined;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marca-escuro py-14 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: bgGradient ? `${bgGradient}, url('${HERO_IMAGE}')` : `url('${HERO_IMAGE}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: overlayColor, opacity: overlayOpacity }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {HERO_BADGE && (
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-destaque">
              {HERO_BADGE}
            </span>
          )}

          <h1
            className="mt-3 font-serif font-bold leading-[1.15] tracking-tight text-white"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)' }}
          >
            <span className="block">{HERO_TITLE.line1}</span>
            <span className="block italic text-destaque">{HERO_TITLE.line2}</span>
          </h1>

          {HERO_ROTATING_PHRASES.length > 0 && (
            <p className="mt-4 font-medium" style={HERO_ROTATING_STYLE}>
              {HERO_ROTATING_PHRASES[phraseIdx]}
            </p>
          )}

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {HERO_SUBTITLE}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { origin: 'hero' })}
              className="inline-flex items-center gap-2.5 rounded-[6px] bg-botao px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl transition-colors hover:bg-botao-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Falar com Advogado</span>
            </a>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-destaque transition-opacity hover:opacity-80"
            >
              <span>Solicitar Análise</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 grid gap-x-6 gap-y-2.5 text-xs font-medium text-white/80 sm:grid-cols-2 sm:text-sm">
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-destaque" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-[8px] border border-white/15 bg-marca shadow-2xl">
            <img
              src={HERO_IMAGE}
              alt={`${BRAND_NAME} — Direito Trabalhista em São Paulo e Campinas`}
              width={1600}
              height={1067}
              fetchPriority="high"
              className="h-[380px] w-full object-cover sm:h-[470px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-marca-escuro/90 px-5 py-4 backdrop-blur-sm">
              <p className="font-serif text-base font-bold text-white">{BRAND_NAME}</p>
              <p className="text-xs font-medium text-destaque">{BRAND_CITY}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
