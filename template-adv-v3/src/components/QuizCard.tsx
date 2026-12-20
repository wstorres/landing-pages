import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { whatsapp } from '@/config';
import { submitLead } from '@/lib/leads';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import type { LandingConfig } from '@/types/landing';

interface QuizCardProps {
  landing: LandingConfig;
  preselectedSituation?: string | null;
}

function formatPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidBrazilianPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 10 && digits.length !== 11) return false;
  const ddd = Number(digits.slice(0, 2));
  return ddd >= 11 && ddd <= 99;
}

export default function QuizCard({ landing, preselectedSituation }: QuizCardProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [started, setStarted] = useState(false);

  const [nome, setNome] = useState('');
  const [phone, setPhone] = useState('');
  const [touched, setTouched] = useState({ nome: false, phone: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setStep(1);
    setAnswers({});
    setNotice(null);
    setStarted(false);
    setSent(false);
  }, [landing.slug]);

  useEffect(() => {
    if (!preselectedSituation) return;
    if (!started) {
      setStarted(true);
      trackEvent('quiz_start', { area: landing.slug });
    }
    setAnswers((prev) => ({ ...prev, 1: preselectedSituation }));
    setNotice(null);
    setStep(2);
    trackEvent('quiz_step', { step: 1, area: landing.slug });
  }, [preselectedSituation, landing.slug, started]);

  const totalSteps = 4;
  const progressPercent = (step / totalSteps) * 100;

  const handleSelectOption = (optionLabel: string, optionNotice?: string) => {
    if (!started) {
      setStarted(true);
      trackEvent('quiz_start', { area: landing.slug });
    }
    setAnswers((prev) => ({ ...prev, [step]: optionLabel }));
    setNotice(optionNotice || null);
    trackEvent('quiz_step', { step, area: landing.slug });

    if (step < 4) {
      setTimeout(() => {
        setStep((prev) => Math.min(4, prev + 1));
      }, optionNotice ? 450 : 120);
    }
  };

  const nomeError =
    (touched.nome || submitAttempted) && nome.trim().length < 2
      ? 'Informe seu nome completo.'
      : '';

  const phoneError =
    (touched.phone || submitAttempted) && !isValidBrazilianPhone(phone)
      ? 'Informe um WhatsApp válido com DDD (ex.: (11) 99999-9999).'
      : '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (nome.trim().length < 2 || !isValidBrazilianPhone(phone)) {
      return;
    }

    setSubmitting(true);

    const formattedAnswers = landing.quiz.steps
      .map((s, idx) => `- ${s.question} ${answers[idx + 1] || 'Não informado'}`)
      .join('\n');

    await submitLead({
      nome: nome.trim(),
      telefone: phone,
      area: landing.areaName,
      situacao: answers[1] || '',
      respostas: formattedAnswers,
    });

    trackEvent('quiz_complete', { area: landing.slug });
    trackEvent('lead_submit', { area: landing.slug });
    trackEvent('whatsapp_click', { origin: 'quiz_submit', area: landing.slug });

    const url = buildWhatsAppUrl(whatsapp.messages.quizSubmit, {
      nome: nome.trim(),
      area: landing.areaName,
      respostas: formattedAnswers,
    });

    setSubmitting(false);
    setSent(true);

    if (url !== '#quiz') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const currentQuizStep = step <= 3 ? landing.quiz.steps[step - 1] : null;

  return (
    <div
      id="quiz"
      className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
    >
      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span>Etapa {step} de {totalSteps}</span>
          {step > 1 && !sent && (
            <button
              type="button"
              onClick={() => {
                setNotice(null);
                setStep((prev) => Math.max(1, prev - 1));
              }}
              className="inline-flex items-center gap-1 text-slate-600 transition hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded"
              aria-label="Voltar para a etapa anterior"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Voltar
            </button>
          )}
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={step}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        >
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-900">{landing.quiz.title}</h2>
      <p className="mt-1 text-sm text-slate-600">{landing.quiz.subtitle}</p>

      {sent ? (
        <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
          <p className="mt-3 text-base font-semibold text-slate-900">
            Solicitação registrada com sucesso
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Caso o WhatsApp não tenha aberto automaticamente, clique no botão de WhatsApp abaixo.
          </p>
        </div>
      ) : currentQuizStep ? (
        <div className="mt-5">
          <p className="mb-3 text-sm font-semibold text-slate-800">
            {currentQuizStep.question}
          </p>
          <div className="space-y-2.5">
            {currentQuizStep.options.map((opt) => {
              const isSelected = answers[step] === opt.label;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => handleSelectOption(opt.label, opt.notice)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          {notice && (
            <div
              className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
              aria-live="polite"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>{notice}</span>
            </div>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div>
            <label
              htmlFor="quiz-nome"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Seu nome completo
            </label>
            <input
              id="quiz-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, nome: true }))}
              placeholder="Digite seu nome"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              aria-invalid={Boolean(nomeError)}
            />
            {nomeError && (
              <p className="mt-1 text-xs text-red-600" aria-live="polite">
                {nomeError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="quiz-whatsapp"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              WhatsApp com DDD
            </label>
            <input
              id="quiz-whatsapp"
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhoneMask(e.target.value))}
              onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
              placeholder="(11) 99999-9999"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              aria-invalid={Boolean(phoneError)}
            />
            {phoneError && (
              <p className="mt-1 text-xs text-red-600" aria-live="polite">
                {phoneError}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:opacity-60"
          >
            {submitting ? 'Enviando...' : landing.quiz.submitText}
          </button>

          <p className="flex items-start gap-2 text-xs text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>{landing.quiz.consentText}</span>
          </p>
        </form>
      )}
    </div>
  );
}
