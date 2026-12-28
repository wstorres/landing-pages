import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import {
  BRAND_NAME,
  BRAND_SLOGAN,
  LOGO_PATH,
  aboutSection,
  contactSection,
  faqSection,
  headerConfig,
  howItWorksSection,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const visibleMenuItems = headerConfig.menuItems.filter((item) => {
    if (item.id === 'quem-somos' && !aboutSection.enabled) return false;
    if (item.id === 'como-funciona' && !howItWorksSection.enabled) return false;
    if (item.id === 'duvidas' && !faqSection.enabled) return false;
    if (item.id === 'contato' && !contactSection.enabled) return false;
    return true;
  });

  return (
    <header className="sticky top-0 z-40 bg-marca-escuro text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex items-center gap-2.5">
          {LOGO_PATH ? (
            <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.45)] ring-2 ring-white/30 sm:h-20 sm:w-20">
              <img src={LOGO_PATH} alt={BRAND_NAME} className="h-full w-full scale-[1.32] object-cover" />
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-destaque text-white">
              <Sparkles className="h-5 w-5" />
            </span>
          )}
          {headerConfig.showLogoText && (
            <div className="leading-tight">
              <span className="block text-xs font-semibold tracking-tight text-white sm:text-sm">
                {BRAND_NAME}
              </span>
              {BRAND_SLOGAN && (
                <span className="hidden text-[10px] text-slate-300 sm:block">{BRAND_SLOGAN}</span>
              )}
            </div>
          )}
        </a>

        {headerConfig.showMenu && (
          <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
            {visibleMenuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-normal text-slate-200 transition-all hover:font-bold hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {headerConfig.showWhatsAppButton && (
            <a
              href={buildWhatsAppUrl(whatsapp.messages.header)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-lg bg-[#1FA855] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#178A45] sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{headerConfig.whatsAppButtonText}</span>
            </a>
          )}

          {headerConfig.showMenu && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="inline-flex items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-white/10 md:hidden"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>
      </div>

      {menuOpen && headerConfig.showMenu && (
        <div className="border-t border-white/10 bg-marca-escuro px-4 py-4 md:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
            {visibleMenuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            {headerConfig.showWhatsAppButton && (
              <a
                href={buildWhatsAppUrl(whatsapp.messages.header)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#1FA855] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#178A45]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{headerConfig.whatsAppButtonText}</span>
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
