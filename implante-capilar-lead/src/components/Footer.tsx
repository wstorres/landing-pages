import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_NAME, contactSection, footerConfig } from '@/config';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const socials = [
    { label: 'Instagram', url: footerConfig.social.instagram },
    { label: 'Facebook', url: footerConfig.social.facebook },
    { label: 'YouTube', url: footerConfig.social.youtube },
  ].filter((s) => Boolean(s.url));

  return (
    <footer className="bg-marca-escuro pb-20 pt-10 text-slate-300 sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row">
          <div>
            <h3 className="text-lg font-extrabold text-white">{BRAND_NAME}</h3>
            <p className="mt-2 text-xs text-slate-400">{contactSection.address}</p>
            <p className="mt-1 text-xs text-slate-400">
              {contactSection.phone} · {contactSection.email}
            </p>
            <p className="mt-1 text-xs text-slate-400">{contactSection.hours}</p>
            {(footerConfig.cnpj || footerConfig.professionalReg) && (
              <p className="mt-2 text-xs text-slate-400">
                {[footerConfig.cnpj, footerConfig.professionalReg].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            {socials.length > 0 && (
              <div className="flex gap-4 text-xs font-medium">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-xs text-teal-300 underline-offset-4 hover:underline"
            >
              Política de Privacidade (LGPD)
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {BRAND_NAME}. Todos os direitos reservados.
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
    </footer>
  );
}
