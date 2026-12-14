import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { FORM_CONFIG, WHATSAPP_MESSAGES } from '@/config';
import { submitLead } from '@/lib/leads';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function ContactForm({ originPostTitle }: { originPostTitle?: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [started, setStarted] = useState(false);

  const handleFocus = () => {
    if (!started) {
      setStarted(true);
      trackEvent('form_start');
    }
  };

  const validate = (name: string, val: string): string => {
    const field = FORM_CONFIG.fields.find((f) => f.name === name);
    if (!field) return '';
    if (field.required && !val.trim()) return 'Campo obrigatório.';
    if (field.type === 'tel' && val.trim() && val.replace(/\D/g, '').length < 10) {
      return 'Informe um WhatsApp válido com DDD.';
    }
    if (field.type === 'email' && val.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return 'Informe um e-mail válido.';
    }
    return '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot || submitting) return;

    const newErrors: Record<string, string> = {};
    for (const f of FORM_CONFIG.fields) {
      const err = validate(f.name, values[f.name] || '');
      if (err) newErrors[f.name] = err;
    }
    if (FORM_CONFIG.requireConsent && !consent) {
      newErrors._consent = 'Você precisa concordar com o aviso de privacidade.';
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    trackEvent('form_submit');
    const res = await submitLead(values, window.location.pathname);
    setSubmitting(false);

    if (res.ok) {
      trackEvent('lead_created');
      trackEvent('conversion');
      setSubmitted(true);
    } else {
      setSubmitError(res.error || 'Erro ao enviar.');
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h3 className="mt-3 text-lg font-bold text-marca">Solicitação recebida!</h3>
        <p className="mt-1 text-sm text-slate-600">
          Você pode continuar o atendimento diretamente pelo WhatsApp.
        </p>
        <a
          href={buildWhatsAppUrl(WHATSAPP_MESSAGES.contact)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'contact_success' })}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-botao px-5 py-3 text-sm font-bold text-white hover:bg-botao-hover"
        >
          Continuar no WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={handleFocus}
      noValidate
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div>
        <h2 className="text-xl font-extrabold text-marca">{FORM_CONFIG.title}</h2>
        <p className="mt-1 text-sm text-slate-600">{FORM_CONFIG.subtitle}</p>
        {originPostTitle && (
          <p className="mt-2 rounded-lg bg-teal-50 px-3 py-1.5 text-xs text-destaque">
            Você está vindo do artigo: <strong>{originPostTitle}</strong>
          </p>
        )}
      </div>

      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
      />

      {FORM_CONFIG.fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={`c-${field.name}`} className="mb-1 block text-xs font-semibold text-slate-700">
            {field.label}
            {field.required && <span className="text-red-500"> *</span>}
          </label>

          {field.type === 'select' ? (
            <select
              id={`c-${field.name}`}
              value={values[field.name] || ''}
              onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
              onBlur={(e) => setErrors((p) => ({ ...p, [field.name]: validate(field.name, e.target.value) }))}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-destaque focus:outline-none"
            >
              <option value="">{field.placeholder}</option>
              {field.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={`c-${field.name}`}
              type={field.type}
              inputMode={field.type === 'tel' ? 'numeric' : undefined}
              value={values[field.name] || ''}
              placeholder={field.placeholder}
              onChange={(e) => {
                const next = field.type === 'tel' ? maskPhone(e.target.value) : e.target.value;
                setValues((p) => ({ ...p, [field.name]: next }));
              }}
              onBlur={(e) => setErrors((p) => ({ ...p, [field.name]: validate(field.name, e.target.value) }))}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-destaque focus:outline-none"
            />
          )}
          {errors[field.name] && <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>}
        </div>
      ))}

      {FORM_CONFIG.requireConsent && (
        <div>
          <label className="flex items-start gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-destaque"
            />
            <span>{FORM_CONFIG.consentText}</span>
          </label>
          {errors._consent && <p className="mt-1 text-xs text-red-500">{errors._consent}</p>}
        </div>
      )}

      {submitError && (
        <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
          {submitError}{' '}
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.contact)}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold underline"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-botao px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-botao-hover disabled:opacity-60"
      >
        <span>{submitting ? 'Enviando...' : FORM_CONFIG.submitText}</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
        <Lock className="h-3 w-3" />
        <span>Seus dados estão protegidos conforme a LGPD.</span>
      </p>
    </form>
  );
}
