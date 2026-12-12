import { CalendarCheck, ShieldCheck } from 'lucide-react';
import { HERO_DATA, WHATSAPP_MESSAGES } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/40 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Coluna de texto e conversão */}
        <div className="lg:col-span-6">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-destaque">
            <ShieldCheck className="h-4 w-4" />
            <span>{HERO_DATA.badge}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-marca sm:text-4xl lg:text-5xl">
            {HERO_DATA.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {HERO_DATA.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.default)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-botao px-6 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-botao-hover hover:shadow-lg"
            >
              <CalendarCheck className="h-5 w-5" />
              <span>{HERO_DATA.primaryCta}</span>
            </a>

            <a
              href={buildWhatsAppUrl(WHATSAPP_MESSAGES.specialist)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-marca shadow-sm transition-all hover:border-destaque hover:text-destaque"
            >
              <WhatsAppIcon className="h-5 w-5 text-destaque" />
              <span>{HERO_DATA.secondaryCta}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-6 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-destaque" />
              Planejamento individualizado
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-destaque" />
              Atendimento humanizado
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-destaque" />
              Acompanhamento completo
            </span>
          </div>
        </div>

        {/* Coluna da imagem principal */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl">
            <img
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              className="h-[320px] w-full rounded-xl object-cover sm:h-[420px] lg:h-[460px]"
            />
            <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-slate-500">
              <span>Ambiente clínico preparado para implantodontia</span>
              <span className="font-semibold text-destaque">Avaliação personalizada</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
