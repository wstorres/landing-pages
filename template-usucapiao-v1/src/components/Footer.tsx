import { useState } from 'react';
import { Building2, Lock, ShieldCheck, X } from 'lucide-react';
import { BRAND_LEGAL_NAME, BRAND_NAME, LOGO_PATH, contactSection, footerConfig, headerConfig } from '@/config';
import { openCookiePreferences } from '@/lib/tracking';
import SocialIcons from './icons/SocialIcons';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookiesOpen, setCookiesOpen] = useState(false);

  return (
    <footer className="bg-marca-escuro pb-20 pt-10 text-slate-300 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
          <div>
            <div className="flex items-center gap-2.5">
              {LOGO_PATH && (
                <img
                  src={LOGO_PATH}
                  alt={BRAND_NAME}
                  className="h-8 w-auto shrink-0 object-contain"
                />
              )}
              <h2 className="text-sm font-bold text-white">{BRAND_NAME}</h2>
            </div>
            {BRAND_LEGAL_NAME && (
              <p className="mt-0.5 text-xs font-medium text-slate-300">{BRAND_LEGAL_NAME}</p>
            )}
            <p className="mt-2 text-xs text-slate-400">{contactSection.address}</p>
            <p className="mt-1 text-xs text-slate-400">
              {contactSection.phone} · {contactSection.email}
            </p>
            <p className="mt-1 text-xs text-slate-400">{contactSection.hours}</p>
            {(footerConfig.cnpj || footerConfig.professionalReg) && (
              <p className="mt-2 text-xs text-slate-400">
                {[footerConfig.cnpj ? `CNPJ: ${footerConfig.cnpj}` : '', footerConfig.professionalReg]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Navegação</h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs md:flex-col">
              {headerConfig.menuItems.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="transition-colors hover:text-white">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <SocialIcons />

            <div className="flex items-center gap-1.5 text-xs text-destaque">
              <Lock className="h-3.5 w-3.5" />
              <span>Ambiente seguro · Conformidade LGPD</span>
            </div>

            <div className="flex flex-col items-start gap-1.5 md:items-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-xs text-destaque underline-offset-4 hover:underline"
              >
                Política de Privacidade (LGPD)
              </button>
              <button
                type="button"
                onClick={() => setCookiesOpen(true)}
                className="text-xs text-destaque underline-offset-4 hover:underline"
              >
                Política de Cookies
              </button>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="text-xs text-destaque underline-offset-4 hover:underline"
              >
                Gerenciar cookies
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 border-b border-white/10 pb-5">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
            <a
              href="https://www.prefeitura.sp.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-slate-300 transition-colors hover:text-white"
            >
              <img
                src="/logos/prefeitura-sp.svg"
                alt="Brasão da Prefeitura Municipal de São Paulo"
                className="h-5 w-5 shrink-0 object-contain"
              />
              <span>Prefeitura Municipal de São Paulo</span>
            </a>

            <a
              href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 transition-colors hover:text-white"
            >
              <ShieldCheck className="h-4 w-4 shrink-0 text-destaque" />
              <span>LGPD — Lei Geral de Proteção de Dados</span>
            </a>

            <a
              href="https://transparencyreport.google.com/safe-browsing/search"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-slate-300 transition-colors hover:text-white"
            >
              <Lock className="h-3.5 w-3.5 shrink-0 text-destaque" />
              <span>Site Seguro</span>
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.
        </p>
        <p className="mt-1.5 text-center text-[11px] text-slate-400">
          Desenvolvido por{' '}
          <a
            href="https://www.upndata.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition-colors hover:text-slate-200"
          >
            upndata-tecnologia
          </a>{' '}
          · www.upndata.com.br
        </p>
      </div>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Política de Privacidade"
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg rounded-2xl bg-white p-6 text-slate-700 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-marca">Política de Privacidade</h3>
            <p className="mt-3 text-sm leading-relaxed">{footerConfig.privacyText}</p>
          </div>
        </div>
      )}
      {cookiesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Política de Cookies"
          onClick={() => setCookiesOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg rounded-2xl bg-white p-6 text-slate-700 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setCookiesOpen(false)}
              aria-label="Fechar"
              className="absolute right-4 top-4 rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-marca">Política de Cookies</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Utilizamos cookies essenciais para o funcionamento da página e, mediante o seu consentimento, cookies de análise e remarketing (Google Analytics, Google Ads e Meta Pixel) para medir o desempenho das campanhas. Você pode aceitar ou recusar esses cookies a qualquer momento.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
