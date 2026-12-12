import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, X } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '@/config';

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-marca-escuro pb-20 pt-12 text-slate-300 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identificação */}
          <div>
            <h3 className="text-lg font-extrabold text-white">{CLINIC_INFO.name}</h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-teal-300">
              {CLINIC_INFO.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Atendimento odontológico focado em implantes dentários e reabilitação oral com planejamento personalizado.
            </p>
          </div>

          {/* Contato e Endereço */}
          <div className="space-y-3 text-sm">
            <h4 className="font-bold text-white">Contato e Localização</h4>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              <span>{CLINIC_INFO.address}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-teal-400" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-teal-400" />
              <span>{CLINIC_INFO.email}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              <span>{CLINIC_INFO.hours}</span>
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white">Navegação</h4>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-teal-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="mt-4 text-xs font-medium text-teal-300 underline-offset-4 hover:underline"
            >
              Política de Privacidade
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} {CLINIC_INFO.name}. Todos os direitos reservados.
        </div>
      </div>

      {/* Modal Política de Privacidade */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Política de Privacidade"
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg rounded-2xl bg-white p-6 text-slate-700 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              aria-label="Fechar política de privacidade"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-bold text-marca">Política de Privacidade</h3>
            <p className="mt-3 text-sm leading-relaxed">
              Esta página tem caráter informativo e disponibiliza canais de contato direto via WhatsApp para agendamento de avaliações odontológicas. Não coletamos dados pessoais sensíveis automaticamente neste site. As informações compartilhadas voluntariamente pelo paciente durante o atendimento são utilizadas exclusivamente para fins de agendamento e comunicação clínica.
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
