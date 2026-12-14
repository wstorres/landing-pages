import { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { BRAND_NAME, BRAND_SLOGAN, LOGO_PATH, NAV_ITEMS, WHATSAPP_MESSAGES } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      setMenuOpen(false);
      if (currentPath === '/') {
        e.preventDefault();
        const id = href.slice(2);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-2.5 text-marca"
        >
          {LOGO_PATH ? (
            <img src={LOGO_PATH} alt={BRAND_NAME} className="h-9 w-auto object-contain" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-marca text-white">
              <Sparkles className="h-5 w-5 text-teal-300" />
            </span>
          )}
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight text-marca sm:text-lg">
              {BRAND_NAME}
            </span>
            <span className="hidden text-[11px] text-slate-500 sm:block">{BRAND_SLOGAN}</span>
          </div>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLink(e, item.href)}
                className={`text-sm font-medium transition-colors ${
                  isActive ? 'font-bold text-destaque' : 'text-slate-600 hover:text-destaque'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.header)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'header' })}
            className="hidden rounded-xl bg-botao px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-botao-hover sm:inline-flex"
          >
            Agendar pelo WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((p) => !p)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
