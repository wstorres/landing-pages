import { Instagram, Linkedin, Youtube, ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/10 blur-[120px]"
      />
      <Reveal className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Cada dia sem estratégia é verba indo para o <span className="text-gradient">concorrente</span>.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-400">
          Agende o diagnóstico gratuito e descubra, em uma conversa de 20 minutos, os três ajustes que mais impactariam
          suas vendas este mês.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contato"
            className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-ink-950 shadow-xl shadow-brand-500/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-400"
          >
            Falar com um especialista
            <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
        <p className="mt-5 text-sm text-slate-500">Sem compromisso · Resposta em até 24h úteis</p>
      </Reveal>
    </section>
  );
}

const navLinks = [
  { href: '#solucoes', label: 'Soluções' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#metodo', label: 'Método' },
  { href: '#resultados', label: 'Resultados' },
  { href: '#contato', label: 'Contato' },
];

const socials = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-950 py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <a href="#inicio" className="flex items-center gap-2.5" aria-label="Converta — início">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 font-display text-lg font-extrabold text-ink-950">
              C
            </span>
            <span className="font-display text-xl font-bold text-white">
              Converta<span className="text-brand-400">.</span>
            </span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3" aria-label="Rodapé">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition-colors hover:text-brand-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-200 hover:border-brand-400/50 hover:text-brand-300"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Converta Marketing Digital. Todos os direitos reservados.</p>
          <p>Feito para empresas que querem crescer com previsibilidade.</p>
        </div>
      </div>
    </footer>
  );
}
