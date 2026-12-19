import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, BRAND_SLOGAN, headerConfig, whatsapp } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1628]/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex flex-col leading-tight">
          <span
            className="text-base font-semibold tracking-wide text-white sm:text-lg"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {BRAND_NAME}
          </span>
          {BRAND_SLOGAN && (
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-300">
              {BRAND_SLOGAN}
            </span>
          )}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {headerConfig.showMenu &&
            headerConfig.menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-slate-200 transition-colors hover:text-[#C5A059]"
              >
                {item.label}
              </a>
            ))}

          {headerConfig.showWhatsAppButton && (
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm bg-[#C5A059] px-5 py-2.5 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#B58E45]"
            >
              {headerConfig.whatsAppButtonText}
            </a>
          )}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="rounded p-2 text-slate-200 hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0B1628] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {headerConfig.menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-slate-200 hover:text-[#C5A059]"
              >
                {item.label}
              </a>
            ))}
            {headerConfig.showWhatsAppButton && (
              <a
                href={buildWhatsAppUrl(whatsapp.messages.header)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-sm bg-[#C5A059] px-4 py-2.5 text-center text-sm font-semibold text-[#0B1628]"
              >
                {headerConfig.whatsAppButtonText}
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
