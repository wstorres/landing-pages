import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  BRAND_NAME,
  HERO_BADGE,
  HERO_IMAGE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0D2420] py-14 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#B86B43]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {HERO_BADGE && (
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#B86B43]">
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white">{HERO_TITLE.line1}</span>
            <span className="block text-[#B86B43]">{HERO_TITLE.line2}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {HERO_SUBTITLE}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#B86B43] px-6 py-3.5 text-sm font-bold text-[#0D2420] shadow-lg transition-colors hover:bg-[#9E5632]"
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
                <CheckCircle2 className="h-4 w-4 text-[#B86B43]" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#163630] p-2 shadow-2xl">
            <img
              src={HERO_IMAGE}
              alt={BRAND_NAME}
              fetchPriority="high"
              className="h-[340px] w-full rounded-xl object-cover sm:h-[420px]"
            />
            <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-slate-300">
              <span>{BRAND_NAME}</span>
              <span className="font-semibold text-[#B86B43]">Atendimento sigiloso</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
