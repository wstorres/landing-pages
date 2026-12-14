// Hero em tela cheia: textos dinâmicos à esquerda, formulário à direita.
// Em telas grandes tudo fica visível sem rolar (header + hero + faixa + rodapé).
import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  HERO_IMAGE,
  overlayColor,
  overlayOpacity,
  ROTATING_PHRASES,
  HERO_ROTATING_STYLE,
  HERO_TITLE,
  HERO_BADGE,
  HERO_SUBTITLE,
  HERO_SEALS,
} from '@/config';
import LeadForm from '@/components/LeadForm';

const INTERVALO = 3500; // troca a cada 3,5 segundos

// Rotativo de frases com fade + deslize, pausa no hover e respeito a prefers-reduced-motion
function FrasesRotativas() {
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<'entra' | 'sai'>('entra');
  const [pausado, setPausado] = useState(false);

  useEffect(() => {
    const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (movimentoReduzido || pausado) return;

    const temporizador = setInterval(() => {
      setFase('sai');
      setTimeout(() => {
        setIndice((i) => (i + 1) % ROTATING_PHRASES.length);
        setFase('entra');
      }, 450);
    }, INTERVALO);
    return () => clearInterval(temporizador);
  }, [pausado]);

  return (
    <p
      aria-live="polite"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      style={{
        color: HERO_ROTATING_STYLE.color,
        fontSize: HERO_ROTATING_STYLE.fontSize,
        textShadow: HERO_ROTATING_STYLE.textShadow,
      }}
      className={`min-h-[3rem] font-semibold leading-snug ${
        fase === 'entra' ? 'frase-entra' : 'frase-sai'
      }`}
    >
      {ROTATING_PHRASES[indice]}
    </p>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-1 items-center overflow-hidden"
      aria-label="Página inicial"
    >
      {/* Imagem de fundo: carregamento prioritário, fácil de trocar em src/config.ts */}
      <img
        src={HERO_IMAGE}
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* Overlay escuro em degradê da cor principal para garantir leitura */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${overlayColor} 0%, ${overlayColor} 100%)`,
          opacity: overlayOpacity,
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-4 pb-24 pt-20 sm:px-6 md:pb-16 md:pt-24 lg:grid-cols-2 lg:gap-12 lg:pb-8 lg:pt-8">
        {/* Coluna esquerda: textos dinâmicos */}
        <div className="animar-entrada [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]">
          {HERO_BADGE && (
            <p className="mb-3 inline-block rounded-full bg-destaque-claro px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-destaque ring-1 ring-destaque/40 sm:text-xs">
              {HERO_BADGE}
            </p>
          )}
          <h1 className="text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            {HERO_TITLE.line1}{' '}
            <span className="text-botao">{HERO_TITLE.line2}</span>
          </h1>
          <div className="mt-4">
            <FrasesRotativas />
          </div>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/90 sm:text-base lg:text-lg">
            {HERO_SUBTITLE}
          </p>

          <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-5">
            {HERO_SEALS.map((selo) => (
              <li key={selo} className="flex items-center gap-2 text-xs font-semibold text-white sm:text-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-botao" aria-hidden="true" />
                {selo}
              </li>
            ))}
          </ul>
        </div>

        {/* Coluna direita: card do formulário */}
        <div id="formulario" className="animar-entrada scroll-mt-24" style={{ animationDelay: '0.15s' }}>
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
