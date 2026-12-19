import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

const projects = [
  {
    image:
      'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cliente de e-commerce realizando uma compra online com cartão de crédito',
    tag: 'E-commerce',
    title: 'Loja de moda feminina',
    result: 'ROAS de 6.2x e +214% de faturamento em 5 meses',
    description:
      'Restruturação completa de campanhas, criativos em vídeo e CRO na página de produto.',
  },
  {
    image:
      'https://images.pexels.com/photos/6476247/pexels-photo-6476247.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Equipe revisando estatísticas de marketing digital em reunião',
    tag: 'SaaS B2B',
    title: 'Plataforma de gestão financeira',
    result: 'CPL reduzido em 58% com MQLs 3x mais qualificados',
    description:
      'Estratégia de conteúdo + LinkedIn Ads integrados ao CRM com nutrição automática.',
  },
  {
    image:
      'https://images.pexels.com/photos/5710187/pexels-photo-5710187.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Cliente fotografando prato em restaurante para redes sociais',
    tag: 'Alimentação',
    title: 'Rede de restaurantes',
    result: '+380 mil seguidores e fila de espera lotada nas 12 unidades',
    description:
      'Social media, influenciadores locais e campanhas de delivery com segmentação por raio.',
  },
  {
    image:
      'https://images.pexels.com/photos/6392833/pexels-photo-6392833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Personal treinadora auxiliando aluna em treino na academia',
    tag: 'Saúde & Fitness',
    title: 'Rede de academias boutique',
    result: '2.400 matrículas no semestre com custo por matrícula 41% menor',
    description:
      'Funil de Meta Ads com remarketing, landing page dedicada e follow-up via WhatsApp.',
  },
];

export function Projects() {
  return (
    <section id="projetos" className="relative overflow-hidden py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-brand-500/40 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">Projetos</span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Resultados que nossos clientes apresentam ao sócio
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Uma amostra de parceiros que trocaram "achismo" por números no painel.
            </p>
          </div>
          <a
            href="#contato"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-400"
          >
            Quero um resultado assim
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>

        <ul className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal as="li" key={project.title} delay={(i % 2) * 120}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-ink-800 transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-2xl hover:shadow-brand-500/10">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                  <span className="glass absolute left-5 top-5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
                    {project.tag}
                  </span>
                </div>
                <div className="relative p-7">
                  <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 font-semibold text-brand-300">{project.result}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
