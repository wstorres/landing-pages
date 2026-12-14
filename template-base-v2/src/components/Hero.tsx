import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  HERO_BADGE,
  HERO_IMAGE,
  HERO_ROTATING_PHRASES,
  HERO_ROTATING_STYLE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  overlayColor,
  overlayOpacity,
} from '@/config';
import LeadForm from './LeadForm';

export default function Hero() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused || HERO_ROTATING_PHRASES.length <= 1) return;

    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_ROTATING_PHRASES.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[calc(100svh-64px)] items-center overflow-hidden py-10 sm:py-14"
    >
      {/* Imagem de fundo */}
      <img
        src={HERO_IMAGE}
        alt="Atendimento especializado"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full -scale-x-100 object-cover"
      />

      {/* Overlay degradê obrigatório para contraste AA */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `linear-gradient(105deg, ${overlayColor} 0%, ${overlayColor} 65%, transparent 100%)`,
          opacity: overlayOpacity,
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Coluna esquerda */}
        <div className="text-white lg:col-span-7">
          {HERO_BADGE && (
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-200 backdrop-blur-sm">
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight drop-shadow-sm sm:text-5xl lg:text-6xl">
            <span className="block">{HERO_TITLE.line1}</span>
            <span className="block text-teal-300">{HERO_TITLE.line2}</span>
          </h1>

          {/* Frase rotativa */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            style={{
              color: HERO_ROTATING_STYLE.color,
              fontSize: HERO_ROTATING_STYLE.fontSize,
              textShadow: HERO_ROTATING_STYLE.textShadow,
            }}
            className="mt-4 min-h-[3.25rem] font-semibold"
          >
            <p key={phraseIndex} className="transition-all duration-500">
              {HERO_ROTATING_PHRASES[phraseIndex]}
            </p>
          </div>

          <p className="mt-2 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {HERO_SUBTITLE}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-100">
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-300" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna direita: Formulário */}
        <div className="lg:col-span-5">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
