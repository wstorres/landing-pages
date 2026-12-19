import { Search, Map, Rocket, TrendingUp } from 'lucide-react';
import { Reveal } from './Reveal';

const steps = [
  {
    icon: Search,
    step: '01',
    title: 'Diagnóstico gratuito',
    description:
      'Em até 48h, analisamos seus canais, concorrentes e funil. Você recebe um mapa claro do que está queimando dinheiro e onde está a oportunidade.',
  },
  {
    icon: Map,
    step: '02',
    title: 'Plano de aquisição',
    description:
      'Montamos a estratégia sob medida: canais, ofertas, verba e metas. Tudo com metas semanais — nada de "vamos ver no que dá".',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Execução em alta velocidade',
    description:
      'Campanhas no ar em até 7 dias, criativos testados toda semana e otimização contínua orientada por dados, não por opinião.',
  },
  {
    icon: TrendingUp,
    step: '04',
    title: 'Escala previsível',
    description:
      'Com o funil validado, escalamos a verba com controle de custo. Você acompanha tudo em dashboard em tempo real, em linguagem simples.',
  },
];

export function Method() {
  return (
    <section id="metodo" className="relative bg-ink-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">Método</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Do primeiro clique à receita previsível
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Um processo validado em mais de 1.200 campanhas. Sem burocracia, sem enrolação — com entrega em cada etapa.
          </p>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, i) => (
            <Reveal as="li" key={item.step} delay={i * 110} className="relative">
              <div className="glass h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-4xl font-extrabold text-white/10 transition-colors duration-300 group-hover:text-brand-500/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200} className="mt-12 text-center">
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-xl shadow-brand-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-400"
          >
            Começar pelo passo 1 — é grátis
          </a>
        </Reveal>
      </div>
    </section>
  );
}
