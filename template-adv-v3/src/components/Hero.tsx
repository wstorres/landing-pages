import { CheckCircle2, MessageCircle } from 'lucide-react';
import { whatsapp } from '@/config';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { LandingConfig } from '@/types/landing';
import QuizCard from '@/components/QuizCard';

interface HeroProps {
  landing: LandingConfig;
  preselectedSituation: string | null;
}

export default function Hero({ landing, preselectedSituation }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl(whatsapp.messages.hero, {
    area: landing.areaName,
  });

  const scrollToQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="inicio"
      className="bg-gradient-to-b from-[#021218] via-[#041b23] to-[#062028] py-12 text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:pt-4">
          <span className="inline-block rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            {landing.eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {landing.heroTitle}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {landing.heroSubtitle}
          </p>

          <ul className="mt-6 space-y-2.5">
            {landing.trustBadges.slice(0, 3).map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2.5 text-sm font-medium text-slate-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={scrollToQuiz}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              Analisar meu caso
            </button>

            <a
              href={whatsappUrl}
              target={whatsappUrl === '#quiz' ? undefined : '_blank'}
              rel={whatsappUrl === '#quiz' ? undefined : 'noopener noreferrer'}
              onClick={() =>
                trackEvent('whatsapp_click', { origin: 'hero', area: landing.slug })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Falar no WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <QuizCard
            landing={landing}
            preselectedSituation={preselectedSituation}
          />
        </div>
      </div>
    </section>
  );
}
