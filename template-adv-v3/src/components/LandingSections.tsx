import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  HelpCircle,
  MessageCircle,
} from 'lucide-react';
import { office, whatsapp } from '@/config';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { LandingConfig } from '@/types/landing';

interface LandingSectionsProps {
  landing: LandingConfig;
  onSelectSituation: (title: string) => void;
}

export default function LandingSections({
  landing,
  onSelectSituation,
}: LandingSectionsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollToQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSituationClick = (title: string) => {
    onSelectSituation(title);
    scrollToQuiz();
  };

  const authorityItems = [
    { value: office.authority.years, label: 'Anos de atuação' },
    { value: office.authority.cases, label: 'Casos atendidos' },
    { value: office.authority.googleRating, label: 'Avaliação no Google' },
  ].filter((item) => item.value.trim());

  const hasTeam = Boolean(office.team.photoUrl.trim());

  const finalWhatsappUrl = buildWhatsAppUrl(whatsapp.messages.finalCta, {
    area: landing.areaName,
  });

  return (
    <>
      {/* Situações */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {landing.situationsTitle}
            </h2>
            <p className="mt-2 text-base text-slate-600">
              {landing.situationsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {landing.situations.slice(0, 8).map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSituationClick(item.title)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                  Analisar esta situação
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bloco de Urgência */}
      <section className="bg-[#062028] py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {landing.urgency.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              {landing.urgency.description}
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 sm:w-auto sm:min-w-[300px]">
            <div>
              <p className="text-3xl font-extrabold text-emerald-400">
                {landing.urgency.highlightNumber}
              </p>
              <p className="mt-1 text-sm text-slate-300">
                {landing.urgency.highlightLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={scrollToQuiz}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              {landing.urgency.ctaText}
            </button>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="bg-[#F0F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {landing.howItWorksTitle}
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {landing.howItWorks.slice(0, 4).map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm"
              >
                <span className="inline-block rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-800">
                  {step.number}
                </span>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objeções: Mas e se...? */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {landing.objectionsTitle}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {landing.objections.slice(0, 4).map((obj) => (
              <div
                key={obj.question}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {obj.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {obj.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Autoridade (só aparece se houver ao menos 1 número preenchido) */}
      {authorityItems.length > 0 && (
        <section className="bg-[#021218] py-14 text-white sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-6 sm:grid-cols-3">
              {authorityItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center"
                >
                  <p className="text-3xl font-extrabold text-emerald-400 sm:text-4xl">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-300">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {office.authority.googleReviewsUrl.trim() && (
              <div className="mt-8 text-center">
                <a
                  href={office.authority.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Ver avaliações no Google
                  <ExternalLink className="h-4 w-4 text-emerald-400" />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Equipe (opcional: só aparece se photoUrl estiver preenchido) */}
      {hasTeam && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 px-4 sm:flex-row sm:px-6">
            <img
              src={office.team.photoUrl}
              alt={office.team.name || 'Advogado responsável'}
              className="h-40 w-40 shrink-0 rounded-2xl object-cover shadow-md"
            />
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Quem vai cuidar do seu caso
              </span>
              {office.team.name && (
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {office.team.name}
                </h2>
              )}
              {office.team.role && (
                <p className="text-sm font-medium text-slate-500">
                  {office.team.role}
                </p>
              )}
              {office.team.bio && (
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {office.team.bio}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Checklist de Documentos */}
      <section className="bg-[#F0F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-6 w-6 text-emerald-700" />
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {landing.documentsTitle}
              </h2>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              {landing.documentsSubtitle}
            </p>
            <ul className="mt-6 space-y-3">
              {landing.documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {landing.faqTitle}
          </h2>

          <div className="mt-8 space-y-3">
            {landing.faq.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-900 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-500 sm:text-base"
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-[#062028] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {landing.finalCta.title}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {landing.finalCta.subtitle}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={scrollToQuiz}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              {landing.finalCta.quizButtonText}
            </button>

            <a
              href={finalWhatsappUrl}
              target={finalWhatsappUrl === '#quiz' ? undefined : '_blank'}
              rel={finalWhatsappUrl === '#quiz' ? undefined : 'noopener noreferrer'}
              onClick={() =>
                trackEvent('whatsapp_click', {
                  origin: 'final_cta',
                  area: landing.slug,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              {landing.finalCta.whatsappButtonText}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
