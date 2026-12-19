import {
  Palette,
  PenLine,
  MessageCircle,
  Smartphone,
  Zap,
  Compass,
  Check,
  BadgeDollarSign,
} from 'lucide-react';
import { INCLUI } from '@/config';

const ICONES: Record<string, typeof Palette> = {
  palette: Palette,
  pen: PenLine,
  message: MessageCircle,
  phone: Smartphone,
  zap: Zap,
  compass: Compass,
};

export default function Inclui() {
  return (
    <section id="inclui" className="relative py-16 sm:py-20">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-md border border-surface-line bg-surface-elevated p-6 sm:p-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-sm border border-brand/40 bg-surface px-4 py-1.5 text-sm font-semibold text-brand">
              <BadgeDollarSign className="h-4 w-4" aria-hidden="true" />
              Tudo incluso por {INCLUI.precoSessao} — {INCLUI.precoAvisoSessao}
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
              {INCLUI.titulo}
            </h2>
          </div>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2">
            {INCLUI.itens.map((item) => {
              const Icone = ICONES[item.icone] ?? Check;
              return (
                <li
                  key={item.titulo}
                  className="flex gap-4 rounded-md border border-surface-line bg-surface p-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border border-brand/40 bg-surface-elevated">
                    <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="flex items-center gap-2 font-semibold text-ink">
                      <Icone className="h-4 w-4 text-brand" aria-hidden="true" />
                      {item.titulo}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.texto}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 rounded-md border border-brand/30 bg-surface px-5 py-4 text-sm leading-relaxed text-warning-soft">
            <strong className="font-semibold">Importante:</strong> {INCLUI.observacao}
          </p>
        </div>
      </div>
    </section>
  );
}
