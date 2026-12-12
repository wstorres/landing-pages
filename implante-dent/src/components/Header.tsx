import { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { CLINIC_INFO, NAV_LINKS } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Identificação da clínica */}
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-marca transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-marca text-white shadow-sm">
            <Sparkles className="h-5 w-5 text-destaque" />
          </span>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-marca">
              {CLINIC_INFO.name}
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
              {CLINIC_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-destaque"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA WhatsApp Desktop + Botão Menu Mobile */}
        <div className="flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-botao px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-botao-hover hover:shadow-md sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Agendar pelo WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-destaque"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-botao px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-botao-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
