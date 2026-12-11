// Topo simples: marca à esquerda, botão de WhatsApp à direita.
// Todos os textos e o link vêm de src/config.ts.
import { Home } from 'lucide-react';
import { BRAND_NAME, BRAND_CITY, LOGO_PATH } from '@/config';
import { linkWhatsApp } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/WhatsAppIcon';

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[#0B1F3A] bg-gradient-to-r from-[#0B1F3A] via-[#0B1F3A] to-[#071527] shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2" aria-label={BRAND_NAME}>
          {LOGO_PATH ? (
            <img src={LOGO_PATH} alt={BRAND_NAME} className="h-9 w-auto" />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-botao">
              <Home className="h-5 w-5 text-marca" aria-hidden="true" />
            </span>
          )}
          <span className="text-lg font-extrabold uppercase tracking-wide text-white">
            {BRAND_NAME} {BRAND_CITY && <span className="text-botao">· {BRAND_CITY}</span>}
          </span>
        </a>
        <a
          href={linkWhatsApp()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-md transition hover:brightness-95 sm:px-5 sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Falar no WhatsApp
        </a>
      </div>
    </header>
  );
}
