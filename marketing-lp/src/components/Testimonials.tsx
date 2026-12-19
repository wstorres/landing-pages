import { Quote, Star } from 'lucide-react';
import { Reveal } from './Reveal';

const testimonials = [
  {
    quote:
      'Em 4 meses o custo por lead caiu pela metade e o comercial passou a reclamar do contrário: de leads demais para qualificar.',
    name: 'Marina Duarte',
    role: 'CEO · Loft Imóveis',
    initials: 'MD',
  },
  {
    quote:
      'A diferença é o método. Pela primeira vez eu consigo prever quanto vou vender no mês seguinte com base no investimento em mídia.',
    name: 'Rafael Nogueira',
    role: 'Fundador · Nortec SaaS',
    initials: 'RN',
  },
  {
    quote:
      'Time técnico, transparente e sem promessa mágica. Os relatórios semanais mudaram a forma como o conselho enxerga o marketing.',
    name: 'Camila Reis',
    role: 'CMO · Vitta Saúde',
    initials: 'CR',
  },
];

export function Testimonials() {
  return (
    <section id="resultados" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">Resultados</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Quem contrata, renova. E recomenda.
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2 text-accent-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
            <span className="ml-2 text-sm font-semibold text-slate-300">4.9/5 em avaliações de clientes</span>
          </div>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 120}>
              <figure className="glass flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40">
                <Quote className="h-8 w-8 text-brand-500/40" />
                <blockquote className="mt-4 flex-1 leading-relaxed text-slate-300">"{t.quote}"</blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-sm font-bold text-ink-950">
                    {t.initials}
                  </span>
                  <div>
                    <p className="font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
