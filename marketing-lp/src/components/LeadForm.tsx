import { useState } from 'react';
import type { FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowRight, CheckCircle2, Loader2, ShieldCheck, Clock, FileText } from 'lucide-react';
import { Reveal } from './Reveal';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
);

const budgets = [
  'Até R$ 3.000/mês',
  'R$ 3.000 a R$ 10.000/mês',
  'R$ 10.000 a R$ 30.000/mês',
  'Acima de R$ 30.000/mês',
  'Ainda não sei',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

const benefits = [
  { icon: FileText, text: 'Relatório de oportunidades do seu nicho' },
  { icon: Clock, text: 'Análise devolvida em até 24h úteis' },
  { icon: ShieldCheck, text: 'Sem spam, sem compromisso, sem enrolação' },
];

export function LeadForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      whatsapp: String(data.get('whatsapp') ?? '').trim(),
      company: String(data.get('company') ?? '').trim() || null,
      budget: String(data.get('budget') ?? ''),
      message: String(data.get('message') ?? '').trim() || null,
    };

    setStatus('submitting');
    setErrorMessage('');

    const { error } = await supabase.from('leads').insert(payload);

    if (error) {
      setErrorMessage(
        'Não conseguimos registrar seu contato agora. Verifique os dados e tente novamente em instantes.',
      );
      setStatus('error');
      return;
    }

    form.reset();
    setStatus('success');
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-ink-800/80 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-200 focus:border-brand-400 focus:ring-2 focus:ring-brand-500/25';

  return (
    <section id="contato" className="relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-brand-500/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">Diagnóstico gratuito</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Descubra hoje quanto <span className="text-gradient">sua empresa pode crescer</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-400">
              Preencha o formulário e receba uma análise personalizada dos seus canais digitais — com o que fazer
              primeiro para gerar mais leads, na prática.
            </p>

            <ul className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit.text} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/10 text-brand-400">
                    <benefit.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium text-slate-200">{benefit.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
              <ShieldCheck className="h-5 w-5 text-brand-400" />
              Seus dados estão protegidos e nunca serão compartilhados.
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="glass rounded-3xl p-8 shadow-2xl shadow-black/40 sm:p-10">
              {status === 'success' ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">Solicitação recebida!</h3>
                  <p className="mt-3 max-w-sm text-slate-400">
                    Um especialista vai analisar seus canais e entrar em contato em até 24h úteis com o diagnóstico da
                    sua empresa.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-sm font-semibold text-brand-300 underline-offset-4 transition-colors hover:text-brand-400 hover:underline"
                  >
                    Enviar outra solicitação
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">Solicite sua análise gratuita</h3>
                    <p className="mt-1 text-sm text-slate-400">Leva menos de 1 minuto.</p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-300">
                        Nome *
                      </label>
                      <input id="name" name="name" type="text" required placeholder="Seu nome" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-slate-300">
                        WhatsApp *
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        minLength={8}
                        placeholder="(11) 99999-9999"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                      E-mail corporativo *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="voce@empresa.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Empresa
                    </label>
                    <input id="company" name="company" type="text" placeholder="Nome da empresa" className={inputClass} />
                  </div>

                  <div>
                    <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Investimento mensal em marketing *
                    </label>
                    <select id="budget" name="budget" required defaultValue="" className={`${inputClass} appearance-none`}>
                      <option value="" disabled>
                        Selecione uma faixa
                      </option>
                      {budgets.map((b) => (
                        <option key={b} value={b} className="bg-ink-800">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-300">
                      Qual seu maior desafio hoje?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Ex.: gero poucos leads, meu CPL está alto…"
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-4 text-base font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Quero meu diagnóstico gratuito
                        <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    Ao enviar, você concorda em receber contato da nossa equipe. Sem spam.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
