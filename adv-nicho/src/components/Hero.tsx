import { useEffect, useState } from 'react';
import { MessageCircle, Lock } from 'lucide-react';
import { HERO, whatsappUrl, WHATSAPP_MESSAGES } from '@/config';

function MockupMacBook() {
  return (
    <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
      <div className="relative rounded-t-md border border-surface-line bg-surface-elevated p-2">
        {/* Tela */}
        <div className="overflow-hidden rounded-sm bg-surface">
          {/* Barra do navegador */}
          <div className="flex items-center gap-1.5 border-b border-surface-line px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-ink-muted/40" />
            <span className="h-2 w-2 rounded-full bg-ink-muted/40" />
            <span className="h-2 w-2 rounded-full bg-ink-muted/40" />
            <div className="ml-3 h-3.5 flex-1 rounded-sm bg-surface-elevated" />
          </div>
          {/* Página jurídica de exemplo */}
          <div className="relative">
            <img
              src={HERO.mockupImagem}
              alt=""
              loading="eager"
              decoding="async"
              className="h-48 w-full object-cover opacity-35 sm:h-60"
            />
            <div className="absolute inset-0 bg-surface/65" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-brand sm:text-xs">
                Exemplo de página
              </p>
              <p className="mt-1 font-display text-base font-bold leading-snug text-ink sm:text-xl">
                Dra. Ana Souza | Direito de Família
                <span className="ml-2 rounded-sm border border-brand/30 bg-surface-elevated px-1.5 py-0.5 font-sans text-[9px] font-medium text-ink-muted sm:text-[10px]">
                  OAB/SP 000.000
                </span>
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-cta px-4 py-1.5 text-xs font-semibold text-cta-ink">
                <MessageCircle className="h-3.5 w-3.5" />
                Falar com a advogada
              </span>
            </div>
          </div>
        </div>
      </div>
      {/* Base do notebook */}
      <div className="mx-auto h-2 w-[88%] rounded-b-md border-x border-b border-surface-line bg-surface-elevated" />
    </div>
  );
}

export default function Hero() {
  const [fraseIndex, setFraseIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const id = setInterval(
      () => setFraseIndex((i) => (i + 1) % HERO.frasesRotativas.length),
      2600
    );
    return () => clearInterval(id);
  }, []);

  const frase = HERO.frasesRotativas[fraseIndex];

  return (
    <section id="topo" className="relative overflow-hidden border-b border-surface-line pt-24 sm:pt-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:pb-24">
        {/* Texto */}
        <div className="text-center lg:text-left">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {HERO.tituloPrefixo}{' '}
            <span className="text-brand">{HERO.tituloDestaque}</span>{' '}
            {HERO.tituloSufixo}
          </h1>

          <p className="mt-4 text-lg font-medium text-ink sm:text-xl" aria-live="polite">
            Otimizada para{' '}
            {HERO.HERO_ROTATING_STYLE === 'colorido' && (
              <span className="text-brand">{frase}</span>
            )}
            {HERO.HERO_ROTATING_STYLE === 'sublinhado' && (
              <span className="border-b border-brand text-ink">{frase}</span>
            )}
            {HERO.HERO_ROTATING_STYLE === 'simples' && <span>{frase}</span>}
          </p>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted lg:mx-0 sm:text-lg">
            {HERO.subtitulo}
          </p>

          {/* Ancoragem de preço */}
          <div className="mt-6 inline-flex flex-col items-center gap-1 rounded-md border border-surface-line bg-surface-elevated px-6 py-4 lg:items-start">
            <div className="flex items-baseline gap-2.5">
              <span className="font-display text-4xl font-bold text-ink sm:text-5xl">
                {HERO.precoValor}
              </span>
              <span className="rounded-sm border border-brand/40 bg-surface px-2 py-0.5 font-sans text-xs font-semibold uppercase tracking-wide text-brand">
                {HERO.precoEtiqueta}
              </span>
            </div>
            <span className="text-xs font-medium text-warning-soft">{HERO.precoAviso}</span>
          </div>

          <div className="mt-6 flex flex-col items-center gap-3 lg:items-start">
            <a
              href={whatsappUrl(WHATSAPP_MESSAGES.ctaHero)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-cta px-6 py-4 text-base font-semibold text-cta-ink transition-colors duration-200 hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              {HERO.ctaTexto}
            </a>
            <p className="flex items-center gap-1.5 text-xs text-ink-muted sm:text-sm">
              <Lock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {HERO.linhaConfianca}
            </p>
          </div>
        </div>

        {/* Mockup */}
        <div className="lg:pl-6">
          <MockupMacBook />
        </div>
      </div>
    </section>
  );
}
