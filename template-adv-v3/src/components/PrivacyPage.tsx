import { ArrowLeft, Shield } from 'lucide-react';
import { BRAND_NAME, office } from '@/config';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 text-slate-800 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para o site
        </a>

        <div className="mt-6 flex items-center gap-3">
          <Shield className="h-7 w-7 text-emerald-700" />
          <h1 className="text-2xl font-bold text-slate-900">
            Política de Privacidade e LGPD
          </h1>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
          <p>
            <strong>{BRAND_NAME}</strong>
            {office.legalName ? ` (${office.legalName})` : ''} trata os dados
            pessoais coletados neste site em conformidade com a Lei Geral de
            Proteção de Dados (Lei nº 13.709/2018).
          </p>
          <p>
            As informações fornecidas no questionário de análise inicial (nome,
            telefone/WhatsApp e respostas sobre a situação jurídica) são
            utilizadas exclusivamente para retorno e atendimento ao solicitante,
            sob sigilo profissional.
          </p>
          {office.email && (
            <p>
              Para solicitar atualização, esclarecimento ou exclusão de seus
              dados, entre em contato pelo e-mail{' '}
              <a
                href={`mailto:${office.email}`}
                className="font-medium text-emerald-700 underline"
              >
                {office.email}
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
