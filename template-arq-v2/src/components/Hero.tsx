import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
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
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  const phrases = HERO_ROTATING_PHRASES.length > 0 ? HERO_ROTATING_PHRASES : [HERO_SUBTITLE];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (phrases.length <= 1) return;
    const interval = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
        setVisible(true);
      }, 280);
    }, 3500);
    return () => clearInterval(interval);
  }, [phrases.length]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-marca-escuro py-16 text-white sm:py-24 lg:min-h-[86vh] lg:py-28"
    >
      {/* Imagem de fundo em tela toda */}
      <img
        src={HERO_IMAGE}
        alt="Projeto arquitetônico moderno — Arquitetura Solut"
        width={1600}
        height={1067}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Overlay configurável */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: overlayColor,
          opacity: overlayOpacity,
        }}
      />
      {/* Degradê lateral configurável para garantir contraste do texto */}
      {heroGradient.enabled && (
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(${heroGradient.direction}, ${heroGradient.from}, ${heroGradient.via}, ${heroGradient.to})`,
          }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {HERO_BADGE && (
            <span className="inline-block rounded-full border border-destaque px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10">
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white">{HERO_TITLE.line1}</span>
            <span className="block text-destaque">{HERO_TITLE.line2}</span>
          </h1>

          <div className="mt-5 flex h-14 max-w-xl items-center overflow-hidden">
            <p
              style={HERO_ROTATING_STYLE}
              className={`line-clamp-2 leading-snug transition-all duration-300 ease-out ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {phrases[phraseIndex]}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-destaque px-6 py-3.5 text-sm font-bold text-marca-escuro shadow-lg transition-colors hover:bg-botao-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Falar com Especialista</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <span>Solicitar Análise</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-200 sm:text-sm">
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-destaque" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
