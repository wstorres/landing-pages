import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import {
  HERO_BADGE,
  HERO_BG_IMAGE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  theme,
} from '@/config';
import LeadForm from './LeadForm';

const CTA_PHRASES = ['Análise Gratuita', 'Baixe Agora', 'Resultado em Segundos'];

export default function Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % CTA_PHRASES.length);
    }, 2000);
    return () => clearInterval(id);
  }, []);
  const light = theme.heroLight === true;
  const titleColor = theme.heroTitle ?? (light ? theme.text : '#FFFFFF');
  const mutedColor = theme.heroSubtitle ?? (light ? theme.textMuted : '#CBD5E1');
  const highlight = theme.heroHighlight ?? (light ? theme.accentText : theme.accent);

  const gradientFrom = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroFrom} ${light ? '75%' : '70%'}, transparent)`
    : theme.heroFrom;
  const gradientVia = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroVia} ${light ? '40%' : '35%'}, transparent)`
    : theme.heroVia;
  const gradientTo = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroTo} 0%, transparent)`
    : theme.heroTo;
  const gradient = `linear-gradient(${HERO_BG_IMAGE ? '90deg' : theme.heroAngle}, ${gradientFrom} 0%, ${gradientVia} 38%, ${gradientTo} 65%)`;
  const glows = [
    `radial-gradient(ellipse 55% 60% at 15% 88%, color-mix(in srgb, ${theme.accent} 18%, transparent) 0%, transparent 70%)`,
    `radial-gradient(ellipse 50% 55% at 58% 18%, color-mix(in srgb, ${theme.primary} 60%, transparent) 0%, transparent 72%)`,
    `radial-gradient(ellipse 45% 60% at 92% 65%, color-mix(in srgb, ${theme.accent} 14%, transparent) 0%, transparent 75%)`,
  ];
  const bgLayers = [
    ...(light ? [gradient] : [...glows, gradient]),
    ...(HERO_BG_IMAGE ? [`url('${HERO_BG_IMAGE}')`] : []),
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marca-escuro py-14 sm:py-20 lg:py-24"
      style={{
        backgroundColor: theme.heroFrom,
        color: titleColor,
        backgroundImage: bgLayers.join(', '),
        ...(HERO_BG_IMAGE ? { backgroundSize: 'cover', backgroundPosition: 'center' } : {}),
      }}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7" style={{ textShadow: '0 2px 12px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.9)' }}>
          {HERO_BADGE && (
            <span
              className="inline-block rounded-full border border-destaque px-4 py-1.5 text-xs font-medium transition-colors"
              style={{ color: titleColor }}
            >
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block" style={{ color: titleColor }}>
              {HERO_TITLE.line1}
            </span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${highlight} 0%, #FDE68A 55%, ${highlight} 100%)`,
                textShadow: 'none',
                filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.65))',
              }}
            >
              {HERO_TITLE.line2}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: mutedColor }}>
            {HERO_SUBTITLE}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://form-usucapiao.upndata.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-emerald-400 to-emerald-600 px-6 py-3.5 text-sm font-bold text-white shadow-[0_6px_0_#065f46,0_12px_24px_rgba(16,185,129,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:from-emerald-400 hover:to-emerald-500 hover:shadow-[0_8px_0_#065f46,0_16px_28px_rgba(16,185,129,0.5)] active:translate-y-1 active:shadow-[0_2px_0_#065f46,0_4px_10px_rgba(16,185,129,0.3)]"
              style={{ textShadow: 'none' }}
            >
              <span
                aria-hidden="true"
                className="animate-btn-flash pointer-events-none absolute inset-0 -z-10 rounded-full bg-emerald-400 blur-md"
              />
              <Calendar className="h-4 w-4 shrink-0" />
              <span className="inline-flex min-w-[175px] justify-center overflow-hidden">
                <span key={phraseIdx} className="animate-btn-slide-ltr inline-block whitespace-nowrap">
                  {CTA_PHRASES[phraseIdx]}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <ul
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium sm:text-sm"
            style={{ color: mutedColor }}
          >
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-destaque" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}