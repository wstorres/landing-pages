import { HeartHandshake, Shield, Smile, Sparkles, Utensils } from 'lucide-react';
import { BENEFITS_DATA } from '@/config';

const ICONS = [Utensils, Smile, Shield, Sparkles, HeartHandshake];

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            Benefícios
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-marca sm:text-4xl">
            Por que escolher implantes dentários?
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Mais do que estética, o tratamento devolve conforto, segurança e qualidade de vida.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS_DATA.map((benefit, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-destaque">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-marca">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
