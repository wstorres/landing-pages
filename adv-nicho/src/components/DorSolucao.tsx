import { Target, ShieldCheck, Scale } from 'lucide-react';
import { DOR_SOLUCAO } from '@/config';

const ICONES: Record<string, typeof Target> = {
  target: Target,
  shield: ShieldCheck,
  scale: Scale,
};

export default function DorSolucao() {
  return (
    <section id="beneficios" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {DOR_SOLUCAO.titulo}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {DOR_SOLUCAO.subtitulo}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {DOR_SOLUCAO.colunas.map((col) => {
            const Icone = ICONES[col.icone] ?? Target;
            return (
              <article
                key={col.titulo}
                className="rounded-md border border-surface-line bg-surface-elevated p-6 transition-colors duration-200 hover:border-brand/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md border border-brand/40 bg-surface">
                  <Icone className="h-5 w-5 text-brand" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{col.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{col.texto}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
