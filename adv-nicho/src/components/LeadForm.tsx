import { useState, type FormEvent } from 'react';
import { MessageCircle, Send, LoaderCircle, CircleCheck, TriangleAlert } from 'lucide-react';
import {
  FORM_CONFIG,
  PRIVACY_CONFIG,
  whatsappUrl,
  WHATSAPP_MESSAGES,
} from '@/config';
import { maskPhoneBR, validateFields, type FieldValues } from '@/lib/validation';
import { enviarLead, buildWhatsAppFormMessage } from '@/lib/leads';
import { trackConversion } from '@/lib/tracking';

type Status = 'idle' | 'enviando' | 'sucesso' | 'erro';

export default function LeadForm() {
  const [values, setValues] = useState<FieldValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [mensagemErro, setMensagemErro] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const set = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'enviando') return;

    // Honeypot: campo invisível preenchido = bot. Silenciosamente ignora.
    if (honeypot) {
      setStatus('erro');
      setMensagemErro(
        'Não foi possível enviar agora. Tente falar diretamente pelo WhatsApp.'
      );
      return;
    }

    const regras = FORM_CONFIG.campos.map((c) => ({
      name: c.name,
      required: c.required,
      type: c.type,
      errorMessage: c.errorMessage,
    }));
    const found = validateFields(regras, values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    setStatus('enviando');
    setMensagemErro('');

    const result = await enviarLead(values);

    if (result.ok) {
      setStatus('sucesso');
      trackConversion('form-lead');
      return;
    }

    setStatus('erro');
    setMensagemErro(result.mensagem);
  }

  const whatsappFormUrl = whatsappUrl(buildWhatsAppFormMessage(values));

  if (status === 'sucesso') {
    return (
      <div
        className="rounded-2xl border border-[#22C55E]/30 bg-[#22C55E]/10 p-8 text-center"
        role="status"
      >
        <CircleCheck className="mx-auto h-12 w-12 text-[#4ADE80]" aria-hidden="true" />
        <h3 className="mt-4 text-xl font-bold text-white">Recebido!</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-gray-300">
          Para adiantar seu atendimento, toque no botão abaixo e envie a mensagem
          pronta — a conversa já vai com seus dados preenchidos.
        </p>
        <a
          href={whatsappFormUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#22C55E] px-6 py-3.5 text-base font-bold text-[#052e16] shadow-[0_0_32px_rgba(34,197,94,0.4)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Continuar no WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
      aria-labelledby="form-titulo"
    >
      <h3 id="form-titulo" className="text-xl font-bold text-white sm:text-2xl">
        {FORM_CONFIG.titulo}
      </h3>
      <p className="mt-2 text-sm text-gray-400">{FORM_CONFIG.subtitulo}</p>

      <div className="mt-6 space-y-4">
        {FORM_CONFIG.campos.map((campo) => {
          const id = `campo-${campo.name}`;
          const value = values[campo.name] ?? '';
          const erro = errors[campo.name];
          return (
            <div key={campo.name}>
              <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-200">
                {campo.label}
                {campo.required && (
                  <span className="ml-1 text-[#F87171]" aria-hidden="true">
                    *
                  </span>
                )}
              </label>
              {campo.type === 'select' ? (
                <select
                  id={id}
                  name={campo.name}
                  value={value}
                  onChange={(e) => set(campo.name, e.target.value)}
                  aria-invalid={Boolean(erro)}
                  aria-describedby={erro ? `${id}-erro` : undefined}
                  className={`w-full rounded-xl border bg-[#0B0D10] px-4 py-3 text-base text-white transition focus:outline-none focus:ring-2 focus:ring-[#0EA5E9] ${
                    erro ? 'border-[#F87171]' : 'border-white/10 focus:border-[#0EA5E9]'
                  } ${value ? '' : 'text-gray-500'}`}
                >
                  <option value="" disabled>
                    {campo.placeholder}
                  </option>
                  {campo.options?.map((op) => (
                    <option key={op} value={op} className="text-white">
                      {op}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={id}
                  name={campo.name}
                  type={campo.type === 'tel' ? 'tel' : 'text'}
                  inputMode={campo.type === 'tel' ? 'tel' : undefined}
                  autoComplete={
                    campo.name === 'nome' ? 'name' : campo.type === 'tel' ? 'tel' : 'off'
                  }
                  placeholder={campo.placeholder}
                  value={value}
                  onChange={(e) =>
                    set(
                      campo.name,
                      campo.type === 'tel' ? maskPhoneBR(e.target.value) : e.target.value
                    )
                  }
                  aria-invalid={Boolean(erro)}
                  aria-describedby={erro ? `${id}-erro` : undefined}
                  className={`w-full rounded-xl border bg-surface px-4 py-3 text-base text-white placeholder:text-gray-400 transition duration-200 focus:outline-none focus:ring-2 focus:ring-brand ${
                    erro ? 'border-danger-soft' : 'border-white/10 focus:border-brand'
                  }`}
                />
              )}
              {erro && (
                <p id={`${id}-erro`} role="alert" className="mt-1.5 text-xs font-medium text-[#F87171]">
                  {erro}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot — invisível para pessoas, visível para bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="campo-empresa-site">Não preencha este campo</label>
        <input
          id="campo-empresa-site"
          type="text"
          name="empresa_site"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === 'erro' && mensagemErro && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-xl border border-[#F87171]/30 bg-[#F87171]/10 px-4 py-3 text-sm text-[#FCA5A5]"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {mensagemErro}{' '}
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.ctaFinal)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-2 hover:text-white"
            >
              Falar pelo WhatsApp
            </a>
          </span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'enviando'}
        className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-cta px-6 py-4 text-base font-semibold text-cta-ink transition-colors duration-200 hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {status === 'enviando' ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden="true" />
            Enviando...
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden="true" />
            Enviar e falar no WhatsApp
          </>
        )}
      </button>

      <p className="mt-4 text-center text-xs leading-relaxed text-gray-400">
        {PRIVACY_CONFIG.avisoPrivacidade}
      </p>
    </form>
  );
}
