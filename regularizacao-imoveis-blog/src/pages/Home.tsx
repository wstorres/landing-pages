import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  BENEFITS_DATA,
  HERO_DATA,
  PROCESS_STEPS,
  TRUST_ITEMS,
  WHATSAPP_MESSAGES,
} from '@/config';
import { getPublishedPosts } from '@/lib/posts';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';
import PostCard from '@/components/PostCard';

export default function Home({ onNavigate }: { onNavigate: (path: string) => void }) {
  const recentPosts = getPublishedPosts().slice(0, 3);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused || HERO_DATA.rotatingPhrases.length <= 1) return;
    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_DATA.rotatingPhrases.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <>
      {/* Hero em 2 colunas, SEM formulário na home */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50/40 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wide text-destaque">
              <ShieldCheck className="h-4 w-4" />
              {HERO_DATA.badge}
            </span>
            <h1 className="mt-4 text-3xl font-black uppercase leading-none tracking-tight text-marca sm:text-4xl lg:text-5xl">
              {HERO_DATA.titleLine1}
            </h1>
            <h2 className="mt-1 text-2xl font-extrabold leading-tight text-destaque sm:text-3xl lg:text-4xl">
              {HERO_DATA.titleLine2}
            </h2>
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              style={{
                color: HERO_DATA.rotatingPhraseColor,
                textShadow: HERO_DATA.rotatingPhraseShadow,
              }}
              className="mt-3 min-h-[2rem] text-base font-bold sm:text-lg"
            >
              <p key={phraseIndex}>{HERO_DATA.rotatingPhrases[phraseIndex]}</p>
            </div>
            <p className="mt-2 text-base leading-relaxed text-slate-600 sm:text-lg">
              {HERO_DATA.subtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="/contato"
                onClick={(e) => {
                  e.preventDefault();
                  trackEvent('cta_click', { location: 'hero_primary' });
                  onNavigate('/contato');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-botao px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-botao-hover"
              >
                <CalendarCheck className="h-5 w-5" />
                <span>{HERO_DATA.primaryCta}</span>
              </a>
              <a
                href={buildWhatsAppUrl(WHATSAPP_MESSAGES.hero)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero_secondary' })}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-marca hover:border-destaque hover:text-destaque"
              >
                {HERO_DATA.secondaryCta}
              </a>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
              {HERO_DATA.highlights.map((h) => (
                <li key={h} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-destaque" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
              <img
                src={HERO_DATA.image}
                alt={HERO_DATA.imageAlt}
                fetchPriority="high"
                width={800}
                height={533}
                className="h-[320px] w-full rounded-xl object-cover sm:h-[400px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Faixa de confiança */}
      <section className="bg-marca py-5 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {TRUST_ITEMS.map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-300" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Benefícios */}
      <section id="beneficios" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-marca sm:text-3xl">
            Benefícios dos implantes dentários
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BENEFITS_DATA.map((b) => (
              <div key={b.title} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
                <h3 className="text-lg font-bold text-marca">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-extrabold text-marca sm:text-3xl">
            Como funciona o tratamento
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s) => (
              <div key={s.step} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-marca text-xs font-extrabold text-white">
                  {s.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-marca">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Últimos artigos do blog */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-marca sm:text-3xl">
                Últimos artigos do blog
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Conteúdo educativo para esclarecer suas dúvidas antes da avaliação.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/blog');
              }}
              className="text-sm font-bold text-destaque hover:underline"
            >
              Ver todos os artigos →
            </a>
          </div>

          {recentPosts.length === 0 ? (
            <p className="mt-8 rounded-xl bg-slate-50 p-6 text-center text-sm text-slate-600">
              Em breve, novos artigos publicados após revisão técnica.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {recentPosts.map((post) => (
                <PostCard key={post.slug} post={post} onNavigate={onNavigate} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Final para /contato */}
      <section className="bg-marca py-14 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Pronto para agendar sua avaliação?
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Converse com nossa equipe e tire suas dúvidas de forma acolhedora e transparente.
          </p>
          <a
            href="/contato"
            onClick={(e) => {
              e.preventDefault();
              trackEvent('cta_click', { location: 'home_final_cta' });
              onNavigate('/contato');
            }}
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-botao px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-botao-hover"
          >
            Ir para página de contato
          </a>
        </div>
      </section>
    </>
  );
}
