// Formulário de captura de leads. Tudo (textos, regras e envio) vem de src/config.ts.
// Efeito de atenção: tremer discreto uma vez ao carregar + brilho na borda a cada
// 8 segundos. Os dois param para sempre no primeiro toque em qualquer campo.
import { useState, useEffect, useRef, FormEvent, ChangeEvent } from 'react';
import { ArrowRight, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  FORM_TITLE,
  FORM_SUBTITLE,
  FORM_BUTTON_TEXT,
  FORM_SELECT_LABEL,
  SITUACOES,
  EMAIL_ENABLED,
  REQUIRED_FIELDS,
  SUCCESS_MESSAGE,
  PRIVACY_URL,
  LEAD_DESTINATION,
  formEffects,
} from '@/config';
import { enviarLead } from '@/lib/leads';
import { mensagemWhatsApp, linkWhatsApp } from '@/lib/whatsapp';
import { dispararEventoLeadPixel, dispararEventoLeadGoogle } from '@/lib/tracking';
import WhatsAppIcon from '@/components/WhatsAppIcon';

type Erros = Partial<Record<'nome' | 'telefone' | 'situacao', string>>;

// Máscara brasileira: (11) 99999-9999
function mascararTelefone(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 11);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
  if (digitos.length <= 10)
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`;
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
}

const inputClasse =
  'w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 ' +
  'focus:border-destaque focus:ring-2 focus:ring-destaque/40 focus:outline-none transition-colors';

export default function LeadForm() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [situacao, setSituacao] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [erros, setErros] = useState<Erros>({});
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [falhou, setFalhou] = useState(false);

  // Efeitos de atenção: desligam para sempre no primeiro toque ou foco em qualquer campo
  const [tremerAtivo, setTremerAtivo] = useState(false);
  const [brilhoAtivo, setBrilhoAtivo] = useState(false);
  const bloqueadoParaSempre = useRef(false);
  const timersRef = useRef<{
    intervalo?: ReturnType<typeof setInterval>;
    brilhoTimeout?: ReturnType<typeof setTimeout>;
  }>({});

  const desligarEfeitosParaSempre = () => {
    if (bloqueadoParaSempre.current) return;
    bloqueadoParaSempre.current = true;
    setTremerAtivo(false);
    setBrilhoAtivo(false);
    if (timersRef.current.intervalo) clearInterval(timersRef.current.intervalo);
    if (timersRef.current.brilhoTimeout) clearTimeout(timersRef.current.brilhoTimeout);
  };

  useEffect(() => {
    if (!formEffects.enabled || bloqueadoParaSempre.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    if (formEffects.shakeOnLoad) {
      setTremerAtivo(true);
    }

    const dispararBrilho = () => {
      if (bloqueadoParaSempre.current) return;
      setBrilhoAtivo(true);
      timersRef.current.brilhoTimeout = setTimeout(() => {
        setBrilhoAtivo(false);
      }, 1200);
    };

    timersRef.current.intervalo = setInterval(dispararBrilho, formEffects.glowEveryMs);

    return () => {
      if (timersRef.current.intervalo) clearInterval(timersRef.current.intervalo);
      if (timersRef.current.brilhoTimeout) clearTimeout(timersRef.current.brilhoTimeout);
    };
  }, []);

  // Validação só depois que a pessoa sai do campo
  const validarCampo = (campo: 'nome' | 'telefone' | 'situacao') => {
    const valores = {
      nome: campo === 'nome' ? nome : 'ok',
      telefone: campo === 'telefone' ? telefone : '1199999999',
      situacao: campo === 'situacao' ? situacao : 'ok',
    };
    const errosAtuais: Erros = {};
    if (REQUIRED_FIELDS.nome && valores.nome.trim().length < 2) errosAtuais.nome = 'Digite seu nome.';
    if (REQUIRED_FIELDS.telefone && valores.telefone.replace(/\D/g, '').length < 10)
      errosAtuais.telefone = 'Telefone incompleto.';
    if (REQUIRED_FIELDS.situacao && !valores.situacao) errosAtuais.situacao = 'Escolha uma opção.';
    setErros((anterior) => ({ ...anterior, [campo]: errosAtuais[campo] }));
  };

  const validarTudo = (): Erros => {
    const errosAtuais: Erros = {};
    if (REQUIRED_FIELDS.nome && nome.trim().length < 2) errosAtuais.nome = 'Digite seu nome.';
    if (REQUIRED_FIELDS.telefone && telefone.replace(/\D/g, '').length < 10)
      errosAtuais.telefone = 'Telefone incompleto.';
    if (REQUIRED_FIELDS.situacao && !situacao) errosAtuais.situacao = 'Escolha uma opção.';
    return errosAtuais;
  };

  const aoEnviar = async (e: FormEvent) => {
    e.preventDefault();
    if (enviando || enviado) return; // bloqueio de duplo clique

    const novosErros = validarTudo();
    setErros(novosErros);
    if (Object.keys(novosErros).length > 0) return;

    // Honeypot preenchido = robô: finge sucesso sem enviar nada
    if (honeypot) {
      setEnviado(true);
      return;
    }

    setEnviando(true);
    setFalhou(false);
    const resultado = await enviarLead({ nome, telefone, email, situacao }, LEAD_DESTINATION);
    setEnviando(false);

    if (resultado.ok) {
      dispararEventoLeadPixel();
      dispararEventoLeadGoogle();
      setEnviado(true);
    } else {
      // Falhou o envio: mensagem amigável + WhatsApp como alternativa
      setFalhou(true);
    }
  };

  if (enviado) {
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8" role="status">
        <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-destaque" strokeWidth={1.6} />
        <h2 className="text-xl font-extrabold text-marca">{SUCCESS_MESSAGE.title}</h2>
        <p className="mt-2 text-sm text-gray-600">{SUCCESS_MESSAGE.text}</p>
        <a
          href={linkWhatsApp(mensagemWhatsApp(nome, situacao))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:brightness-95 sm:w-auto"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {SUCCESS_MESSAGE.whatsappButton}
        </a>
      </div>
    );
  }

  if (falhou) {
    return (
      <div className="rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8" role="alert">
        <h2 className="text-xl font-extrabold text-marca">Não conseguimos enviar agora.</h2>
        <p className="mt-2 text-sm text-gray-600">
          Sem problema — você pode falar direto com a gente pelo WhatsApp. É o caminho mais rápido.
        </p>
        <a
          href={linkWhatsApp(mensagemWhatsApp(nome, situacao))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:brightness-95 sm:w-auto"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Falar no WhatsApp
        </a>
        <button
          onClick={() => setFalhou(false)}
          className="mt-4 block w-full text-center text-xs font-medium text-gray-500 underline underline-offset-2 hover:text-gray-700"
        >
          Tentar enviar pelo formulário de novo
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl bg-white p-6 shadow-2xl sm:p-8 ${
        tremerAtivo ? 'form-tremer' : ''
      } ${brilhoAtivo ? 'form-brilho' : ''}`}
      onFocus={desligarEfeitosParaSempre}
      onPointerDown={desligarEfeitosParaSempre}
    >
      <h2 className="text-2xl font-extrabold text-marca">{FORM_TITLE}</h2>
      <p className="mb-6 mt-1 text-sm text-gray-600">{FORM_SUBTITLE}</p>

      <form onSubmit={aoEnviar} noValidate>
        {/* Honeypot escondido: campo invisível que só robôs preenchem */}
        <input
          type="text"
          name="empresa"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        <div className="space-y-4">
          <div>
            <label htmlFor="nome" className="mb-1 block text-sm font-semibold text-marca">
              Nome
            </label>
            <input
              id="nome"
              name="nome"
              type="text"
              autoComplete="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              onBlur={() => validarCampo('nome')}
              placeholder="Seu nome completo"
              className={inputClasse}
              aria-invalid={!!erros.nome}
            />
            {erros.nome && <p className="mt-1 text-xs font-medium text-red-500">{erros.nome}</p>}
          </div>

          <div>
            <label htmlFor="telefone" className="mb-1 block text-sm font-semibold text-marca">
              WhatsApp/Telefone
            </label>
            <input
              id="telefone"
              name="telefone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={telefone}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setTelefone(mascararTelefone(e.target.value))}
              onBlur={() => validarCampo('telefone')}
              placeholder="(11) 99999-9999"
              className={inputClasse}
              aria-invalid={!!erros.telefone}
            />
            {erros.telefone && <p className="mt-1 text-xs font-medium text-red-500">{erros.telefone}</p>}
          </div>

          {EMAIL_ENABLED && (
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-marca">
                E-mail <span className="font-normal text-gray-500">(opcional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@email.com"
                className={inputClasse}
              />
            </div>
          )}

          <div>
            <label htmlFor="situacao" className="mb-1 block text-sm font-semibold text-marca">
              {FORM_SELECT_LABEL}
            </label>
            <select
              id="situacao"
              name="situacao"
              value={situacao}
              onChange={(e) => setSituacao(e.target.value)}
              onBlur={() => validarCampo('situacao')}
              className={inputClasse}
              aria-invalid={!!erros.situacao}
            >
              <option value="">Selecione uma opção…</option>
              {SITUACOES.map((op) => (
                <option key={op} value={op}>
                  {op}
                </option>
              ))}
            </select>
            {erros.situacao && <p className="mt-1 text-xs font-medium text-red-500">{erros.situacao}</p>}
          </div>

          <button
            type="submit"
            disabled={enviando}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-botao px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-marca shadow-md transition hover:bg-botao-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {enviando ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Enviando…
              </>
            ) : (
              <>
                {FORM_BUTTON_TEXT}
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>

          <p className="flex flex-wrap items-center justify-center gap-1.5 text-center text-xs text-gray-500">
            <ShieldCheck className="h-3.5 w-3.5 text-destaque" />
            Seus dados estão seguros. Não enviamos spam.{' '}
            <a href={PRIVACY_URL} className="font-medium text-destaque underline underline-offset-2">
              Privacidade
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
