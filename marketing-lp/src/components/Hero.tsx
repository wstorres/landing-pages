import { ArrowRight, TrendingUp, Target, MousePointerClick } from 'lucide-react';
import { Reveal } from './Reveal';

const stats = [
  { value: '+R$ 42M', label: 'em receita gerada para clientes' },
  { value: '3.7x', label: 'retorno médio sobre investimento em ads' },
  { value: '+1.200', label: 'campanhas otimizadas desde 2018' },
];

export function Hero() {
  return (
    <section id="inicio" className="grid-bg relative overflow-hidden pb-20 pt-36 lg:pb-28 lg:pt-44">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[140px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-accent-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-brand-400 animate-pulse-ring" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              Agenda de dezembro aberta — 4 vagas
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Seu marketing deveria ser uma <span className="text-gradient">máquina de receita</span>, não uma aposta.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
              Planejamos, executamos e otimizamos tráfego pago, SEO e conteúdo para empresas que querem
              <strong className="font-semibold text-slate-200"> leads qualificados chegando todos os dias</strong> — com
              previsibilidade e relatórios que você realmente entende.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contato"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-xl shadow-brand-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-brand-400/40 sm:w-auto"
              >
                Receber diagnóstico gratuito
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#projetos"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:border-brand-400/50 hover:bg-white/5 sm:w-auto"
              >
                Ver casos reais
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <p className="mt-5 text-sm text-slate-500">
              Análise sem custo e sem compromisso · Resposta em até 24h úteis
            </p>
          </Reveal>
        </div>

        <Reveal delay={500}>
          <dl className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass rounded-2xl px-6 py-6 text-center transition-colors duration-300 hover:border-brand-500/30"
              >
                <dt className="order-2 mt-1 block text-sm text-slate-400">{stat.label}</dt>
                <dd className="order-1 font-display text-3xl font-bold text-white">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={600}>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-slate-500">
            <span className="flex items-center gap-2 text-sm font-medium">
              <Target className="h-4 w-4 text-brand-400" /> Campanhas orientadas a dados
            </span>
            <span className="flex items-center gap-2 text-sm font-medium">
              <MousePointerClick className="h-4 w-4 text-brand-400" /> Otimização contínua de conversão
            </span>
            <span className="flex items-center gap-2 text-sm font-medium">
              <TrendingUp className="h-4 w-4 text-brand-400" /> Escala com controle de custo
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
