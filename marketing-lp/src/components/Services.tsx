import { Megaphone, Search, PenTool, Bot, BarChart3, Mail } from 'lucide-react';
import { Reveal } from './Reveal';

const services = [
  {
    icon: Megaphone,
    title: 'Tráfego Pago',
    description:
      'Google, Meta e LinkedIn Ads com estrutura de conta, criativos e ofertas testadas semanalmente para reduzir seu custo por lead.',
  },
  {
    icon: Search,
    title: 'SEO',
    description:
      'Posicionamento orgânico sustentável: pesquisa de palavras-chave, otimização técnica e conteúdo que ranqueia e converte.',
  },
  {
    icon: PenTool,
    title: 'Conteúdo & Social',
    description:
      'Calendário editorial e produções que constroem autoridade, nutram audiência e sustentam o funil de vendas.',
  },
  {
    icon: Bot,
    title: 'Automação & CRM',
    description:
      'Nutrição por e-mail e WhatsApp, qualificação automática de leads e integração direta com o seu funil comercial.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & CRO',
    description:
      'Rastreamento completo, dashboards em tempo real e testes A/B na landing page para extrair mais de cada clique.',
  },
  {
    icon: Mail,
    title: 'E-mail Marketing',
    description:
      'Fluxos de boas-vindas, recuperação de carrinho e reativação de base que transformam contatos em receita recorrente.',
  },
];

export function Services() {
  return (
    <section id="solucoes" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">Soluções</span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tudo o que falta para o seu funil vender
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Não entregamos "posts e anúncios". Entregamos um sistema de aquisição completo, ajustado ao seu ticket e ao
            seu ciclo de venda.
          </p>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.title} delay={(i % 3) * 100}>
              <div className="group glass h-full rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-brand-500/10">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-ink-950">
                  <service.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
