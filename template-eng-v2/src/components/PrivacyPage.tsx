import { ArrowLeft, Shield } from 'lucide-react';
import { BRAND_NAME, PRIVACY_CONFIG, contactSection, footerConfig, tracking } from '@/config';
import { openCookiePreferences } from '@/lib/tracking';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-marca-escuro text-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-destaque" />
            <span className="text-sm font-bold">{BRAND_NAME}</span>
          </div>
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-destaque hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a página inicial
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-extrabold text-marca">
            Política de Privacidade e Cookies
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            {footerConfig.privacyText}
          </p>

          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-xs font-bold uppercase text-slate-500">Base legal</dt>
              <dd className="mt-1 text-slate-700">{PRIVACY_CONFIG.legalBasis}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-xs font-bold uppercase text-slate-500">Finalidade</dt>
              <dd className="mt-1 text-slate-700">{PRIVACY_CONFIG.purpose}</dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <dt className="text-xs font-bold uppercase text-slate-500">Retenção</dt>
              <dd className="mt-1 text-slate-700">{PRIVACY_CONFIG.retention}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-lg font-bold text-marca">Cookies e ferramentas utilizadas</h2>
          <p className="mt-2 text-sm text-slate-600">
            Cookies não essenciais são ativados somente após o seu consentimento explícito. Você pode alterar ou revogar sua escolha a qualquer momento.
          </p>

          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="rounded-xl border border-slate-200 p-4">
              <strong className="text-slate-900">Necessários (sempre ativos):</strong> garantem o
              funcionamento básico da página e salvam sua preferência de consentimento.
            </li>
            <li className="rounded-xl border border-slate-200 p-4">
              <strong className="text-slate-900">Análise (Google Analytics 4):</strong>{' '}
              {tracking.ga4Id ? 'configurado' : 'desativado no momento'}. Mede acessos e eventos de
              navegação sem enviar dados pessoais (nome, CPF, telefone ou e-mail).
            </li>
            <li className="rounded-xl border border-slate-200 p-4">
              <strong className="text-slate-900">Marketing e remarketing (Meta Pixel / Google Ads):</strong>{' '}
              {tracking.metaPixelId || tracking.googleAdsId
                ? 'configurado'
                : 'desativado no momento'}
              . Utilizado para medir conversões e desempenho de campanhas, mediante seu aceite.
            </li>
          </ul>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openCookiePreferences}
              className="rounded-lg bg-botao px-4 py-2 text-xs font-bold text-white hover:bg-botao-hover"
            >
              Gerenciar cookies
            </button>
            <span className="text-xs text-slate-500">
              Dúvidas? Entre em contato: {contactSection.email}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
