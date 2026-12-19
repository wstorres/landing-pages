import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { whatsappUrl, WHATSAPP_MESSAGES } from '@/config';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#beneficios', label: 'Por que ter uma' },
    { href: '#inclui', label: 'O que está incluso' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#faq', label: 'Dúvidas' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? 'border-b border-white/10 bg-surface/95 backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#topo"
          className="flex cursor-pointer items-center gap-2 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          aria-label="Início"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-brand/50 bg-surface-elevated">
            <span className="font-display text-base font-bold text-brand">LP</span>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
            Landing Page <span className="text-brand">Pro</span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Navegação principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="cursor-pointer rounded text-sm font-medium text-ink-muted transition-colors duration-200 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl(WHATSAPP_MESSAGES.ctaHero)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden cursor-pointer items-center gap-2 rounded-md bg-cta px-4 py-2 text-sm font-semibold text-cta-ink transition-colors duration-200 hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-surface-line text-ink transition-colors duration-200 hover:bg-surface-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          className="border-t border-surface-line bg-surface px-4 pb-4 pt-2 md:hidden"
          aria-label="Menu móvel"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block cursor-pointer rounded-md px-3 py-3 text-base font-medium text-ink-muted transition-colors duration-200 hover:bg-surface-elevated hover:text-ink"
            >
              {l.label}
            </a>
          ))}
          <a
            href={whatsappUrl(WHATSAPP_MESSAGES.ctaHero)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-md bg-cta px-4 py-3 text-base font-semibold text-cta-ink transition-colors duration-200 hover:bg-cta-hover"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
