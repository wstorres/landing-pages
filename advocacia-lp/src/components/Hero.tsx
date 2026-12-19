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

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#0B1628] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {HERO_BADGE && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
              {HERO_BADGE}
            </p>
          )}

          <h1
            className="mt-5 text-4xl font-semibold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            <span className="block">{HERO_TITLE.line1}</span>
            <span className="block">{HERO_TITLE.line2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300">
            {HERO_SUBTITLE}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppUrl(whatsapp.messages.schedule)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#B58E45]"
            >
              Agendar conversa pelo WhatsApp
            </a>

            <a
              href="#areas"
              className="rounded-sm border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Ver áreas de atuação
            </a>
          </div>

          {HERO_TRUST_BADGES.length > 0 && (
            <p className="mt-8 text-xs tracking-wider text-slate-400">
              {HERO_TRUST_BADGES.join(' · ')}
            </p>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden border border-white/15 bg-[#11223D] p-2">
            <img
              src={HERO_IMAGE}
              alt={`Foto institucional — ${BRAND_NAME}`}
              width={450}
              height={550}
              fetchPriority="high"
              className="h-[380px] w-full object-cover sm:h-[440px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
