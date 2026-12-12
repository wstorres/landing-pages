import { Check } from 'lucide-react';
import { DIFFERENTIALS_DATA } from '@/config';

export default function DifferentialsSection() {
  return (
    <section className="bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-destaque">
                Diferenciais
              </span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-marca sm:text-3xl">
                Compromisso com o seu conforto e transparência
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Cuidamos de cada detalhe do atendimento para que você se sinta acolhido e bem informado em todas as decisões.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {DIFFERENTIALS_DATA.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-destaque">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
