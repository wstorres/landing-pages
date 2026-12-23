import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { LEAD_SHEET_URL, formConfig, formEffects, whatsapp, theme } from '@/config';
import { sendLeadToSheet, submitLead } from '@/lib/leads';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function LeadForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [effectsStopped, setEffectsStopped] = useState(false);
  const [shakeActive, setShakeActive] = useState(false);
  const [glowActive, setGlowActive] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    if (!formEffects.enabled || effectsStopped) return;

    let shakeTimer: number | undefined;
    if (formEffects.shakeOnLoad) {
      shakeTimer = window.setTimeout(() => setShakeActive(true), 1000);
    }

    const glowInterval = window.setInterval(() => {
      setGlowActive(true);
      window.setTimeout(() => setGlowActive(false), 1200);
    }, formEffects.glowEveryMs);

    const onWindowBlur = () => {
      if (document.activeElement === iframeRef.current) {
        setEffectsStopped(true);
      }
    };
    window.addEventListener('blur', onWindowBlur);

    return () => {
      if (shakeTimer) clearTimeout(shakeTimer);
      clearInterval(glowInterval);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [effectsStopped]);

  const stopEffects = () => {
    if (!effectsStopped) {
      setEffectsStopped(true);
      trackEvent('form_start');
    }
  };

  const validateField = (name: string, val: string): string => {
    const field = formConfig.fields.find((f) => f.name === name);
    if (!field) return '';
    const isRequired = field.required || name === 'nome' || name === 'whatsapp';
    if (isRequired && !val.trim()) return 'Campo obrigatório.';
    if (name === 'nome' && val.replace(/[^a-zA-ZÀ-ÿ]/g, '').length < 2) {
      return 'Informe seu nome (mínimo 2 letras).';
    }
    if (field.type === 'tel' || name === 'whatsapp') {
      const digits = val.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) {
        return 'Informe um WhatsApp válido com DDD (10 ou 11 dígitos).';
      }
    }
    if (field.type === 'email' && val.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      return 'Informe um e-mail válido.';
    }
    return '';
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (honeypot) return;
    if (submitting) return;

    const newErrors: Record<string, string> = {};
    for (const field of formConfig.fields) {
      const err = validateField(field.name, values[field.name] || '');
      if (err) newErrors[field.name] = err;
    }
    if (formConfig.requireConsent && !consent) {
      newErrors._consent = 'Você precisa concordar para continuar.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');
    trackEvent('form_submit');

    if (LEAD_SHEET_URL) {
      sendLeadToSheet(values, honeypot);
      trackEvent('lead_created');
      trackEvent('conversion');
      window.open(buildWhatsAppUrl(whatsapp.messages.formSuccess, values), '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      setSubmitting(false);
      return;
    }

    const result = await submitLead(values);
    setSubmitting(false);

    if (result.ok) {
      trackEvent('lead_created');
      trackEvent('conversion');
      setSubmitted(true);
    } else {
      setSubmitError(result.error || 'Erro ao enviar. Tente pelo WhatsApp.');
    }
  };

  const cardClasses = [
    'rounded-2xl bg-white p-6 shadow-2xl sm:p-7 transition-shadow',
    !effectsStopped && shakeActive ? 'animate-form-shake' : '',
    !effectsStopped && glowActive ? 'animate-form-glow' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      id="formulario-lead"
      onFocusCapture={stopEffects}
      onPointerDown={stopEffects}
      className={cardClasses}
    >
      <div className="mb-5">
        <h2 className="text-xl font-extrabold text-marca sm:text-2xl">{formConfig.title}</h2>
        <p className="mt-1 text-sm text-slate-600">{formConfig.subtitle}</p>
      </div>

      {formConfig.mode === 'embed' ? (
        formConfig.embed.type === 'iframe' ? (
          <iframe
            ref={iframeRef}
            src={formConfig.embed.iframeUrl}
            title={formConfig.title}
            loading="lazy"
            style={{ height: `${formConfig.embed.height}px` }}
            className="w-full rounded-xl border-0"
          />
        ) : (
          <div dangerouslySetInnerHTML={{ __html: formConfig.embed.html }} />
        )
      ) : submitted ? (
        <div className="rounded-xl p-5 text-center" style={{ backgroundColor: theme.accentSoft }}>
          <CheckCircle2 className="mx-auto h-10 w-10" style={{ color: theme.accentText }} />
          <h3 className="mt-3 text-lg font-bold text-marca">Recebemos seus dados!</h3>
          <p className="mt-1 text-sm text-slate-600">
            Clique abaixo para continuar seu atendimento diretamente pelo WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl(whatsapp.messages.formSuccess, values)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { origin: 'form_success' })}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-botao px-5 py-3.5 text-sm font-bold text-white shadow-md hover:bg-botao-hover"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Continuar no WhatsApp</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          {/* Honeypot anti-spam */}
          <input
            type="text"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
          />

          {formConfig.fields.map((field) => {
            const val = values[field.name] || '';
            const err = errors[field.name];
            return (
              <div key={field.name}>
                <label
                  htmlFor={`field-${field.name}`}
                  className="mb-1 block text-xs font-semibold text-slate-700"
                >
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    id={`field-${field.name}`}
                    value={val}
                    onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
                    onBlur={(e) =>
                      setErrors((p) => ({ ...p, [field.name]: validateField(field.name, e.target.value) }))
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-destaque focus:outline-none focus:ring-2 focus:ring-destaque/20"
                  >
                    <option value="">{field.placeholder || 'Selecione'}</option>
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    id={`field-${field.name}`}
                    rows={3}
                    value={val}
                    placeholder={field.placeholder}
                    onChange={(e) => setValues((p) => ({ ...p, [field.name]: e.target.value }))}
                    onBlur={(e) =>
                      setErrors((p) => ({ ...p, [field.name]: validateField(field.name, e.target.value) }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-destaque focus:outline-none focus:ring-2 focus:ring-destaque/20"
                  />
                ) : (
                  <input
                    id={`field-${field.name}`}
                    type={field.type}
                    inputMode={field.type === 'tel' ? 'numeric' : undefined}
                    value={val}
                    placeholder={field.placeholder}
                    onChange={(e) => {
                      const next = field.type === 'tel' ? maskPhone(e.target.value) : e.target.value;
                      setValues((p) => ({ ...p, [field.name]: next }));
                    }}
                    onBlur={(e) =>
                      setErrors((p) => ({ ...p, [field.name]: validateField(field.name, e.target.value) }))
                    }
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:border-destaque focus:outline-none focus:ring-2 focus:ring-destaque/20"
                  />
                )}

                {err && <p className="mt-1 text-xs text-red-500">{err}</p>}
              </div>
            );
          })}

          {formConfig.requireConsent && (
            <div>
              <label className="flex items-start gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-destaque focus:ring-destaque"
                />
                <span>{formConfig.consentText}</span>
              </label>
              {errors._consent && <p className="mt-1 text-xs text-red-500">{errors._consent}</p>}
            </div>
          )}

          {submitError && (
            <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700">
              {submitError}{' '}
              <a
                href={buildWhatsAppUrl(whatsapp.messages.formSuccess, values)}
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
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-botao px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-botao-hover disabled:opacity-60"
          >
            <span>{submitting ? 'Enviando...' : formConfig.submitText}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-500">
            <Lock className="h-3 w-3 shrink-0" />
            <span>
              Seus dados são salvos para contato.{' '}
              <a href="/privacidade" className="underline hover:text-slate-700">
                Política de Privacidade
              </a>
            </span>
          </p>
        </form>
      )}
    </div>
  );
}
