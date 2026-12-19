import { MessageCircle } from 'lucide-react';
import { COMO_FUNCIONA, whatsappUrl, WHATSAPP_MESSAGES } from '@/config';

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {COMO_FUNCIONA.titulo}
        </h2>

        <ol className="mt-12 grid gap-8 md:grid-cols-3">
          {COMO_FUNCIONA.passos.map((passo, i) => (
            <li key={passo.titulo} className="relative text-center">
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-brand/50 bg-surface-elevated">
                <span className="font-display text-2xl font-bold text-brand">
                  {i + 1}
                </span>
              </div>
              {i < COMO_FUNCIONA.passos.length - 1 && (
                <span
                  className="pointer-events-none absolute left-[calc(50%+2.25rem)] top-7 hidden h-px w-[calc(100%-4.5rem)] bg-surface-line md:block"
                  aria-hidden="true"
                />
              )}
              <h3 className="mt-4 font-display text-xl font-bold text-ink">{passo.titulo}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                {passo.texto}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center">
          <a
            href={whatsappUrl(WHATSAPP_MESSAGES.ctaHero)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-cta bg-surface-elevated px-6 py-3 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-cta hover:text-cta-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Começar agora pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
