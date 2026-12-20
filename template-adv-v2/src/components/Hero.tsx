import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BRAND_NAME,
  HERO_BADGE,
  HERO_IMAGE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  theme,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marca-escuro py-14 text-white sm:py-20 lg:py-24"
      style={{
        backgroundColor: theme.heroFrom,
        backgroundImage: [
          `radial-gradient(ellipse 55% 60% at 15% 88%, color-mix(in srgb, ${theme.accent} 18%, transparent) 0%, transparent 70%)`,
          `radial-gradient(ellipse 50% 55% at 58% 18%, color-mix(in srgb, ${theme.primary} 60%, transparent) 0%, transparent 72%)`,
          `radial-gradient(ellipse 45% 60% at 92% 65%, color-mix(in srgb, ${theme.accent} 14%, transparent) 0%, transparent 75%)`,
          `linear-gradient(${theme.heroAngle}, ${theme.heroFrom} 0%, ${theme.heroVia} 50%, ${theme.heroTo} 100%)`,
        ].join(', '),
      }}
    >

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {HERO_BADGE && (
            <span className="inline-block rounded-full border border-destaque px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10">
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white">{HERO_TITLE.line1}</span>
            <span className="block text-destaque">{HERO_TITLE.line2}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {HERO_SUBTITLE}
          </p>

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

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-300 sm:text-sm">
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-destaque" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-marca p-2 shadow-2xl">
            <img
              src={HERO_IMAGE}
              alt={`${BRAND_NAME} — Consultoria em Direito Previdenciário, Civil e Família em São Paulo`}
              width={1600}
              height={1067}
              fetchPriority="high"
              className="h-[380px] w-full rounded-xl object-cover sm:h-[470px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}