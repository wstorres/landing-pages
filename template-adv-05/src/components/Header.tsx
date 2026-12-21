import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_NAME, BRAND_SLOGAN, headerConfig, LOGO_PATH, whatsapp } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-marca-escuro/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <img src={LOGO_PATH} alt={BRAND_NAME} width={36} height={36} className="h-9 w-9 object-contain" />
          {headerConfig.showLogoText && (
            <div className="leading-tight">
              <span className="block font-serif text-base font-bold tracking-tight text-white sm:text-lg">
                {BRAND_NAME}
              </span>
              <span className="hidden text-[11px] font-medium text-white/70 sm:block">
                {BRAND_SLOGAN}
              </span>
            </div>
          )}
        </a>

        {headerConfig.showMenu && (
          <nav aria-label="Navegação principal" className="hidden items-center gap-6 lg:flex">
            {headerConfig.menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-semibold uppercase tracking-wider text-white/85 transition-colors hover:text-destaque"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {headerConfig.showWhatsAppButton && (
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { origin: 'header' })}
              className="hidden items-center gap-2 rounded-[6px] bg-destaque px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-marca-escuro shadow-lg transition-opacity hover:opacity-90 sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{headerConfig.whatsAppButtonText}</span>
            </a>
          )}

          {headerConfig.showMenu && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={menuOpen}
              className="inline-flex rounded-[6px] border border-white/20 p-2 text-white lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          )}
        </div>
      </div>

      {menuOpen && headerConfig.showMenu && (
        <nav aria-label="Menu mobile" className="border-t border-white/10 bg-marca px-4 py-4 lg:hidden">
          <ul className="space-y-3">
            {headerConfig.menuItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="block text-sm font-semibold uppercase tracking-wider text-white/90 hover:text-destaque"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
