import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_NAME, contactSection, footerConfig } from '@/config';

function SocialBadgeIcon({ name }: { name: string }) {
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
      </svg>
    );
  }
  if (name === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
      </svg>
    );
  }
  if (name === 'LinkedIn') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
    </svg>
  );
}

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const socials = [
    { label: 'Instagram', url: footerConfig.social.instagram },
    { label: 'Facebook', url: footerConfig.social.facebook },
    { label: 'LinkedIn', url: (footerConfig.social as { linkedin?: string }).linkedin },
    { label: 'YouTube', url: footerConfig.social.youtube },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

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
              <div className="flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                  >
                    <SocialBadgeIcon name={s.label} />
                    <span>{s.label}</span>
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
