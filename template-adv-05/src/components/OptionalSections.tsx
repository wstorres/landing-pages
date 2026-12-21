import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ClipboardCheck,
  Clock,
  FileSearch,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import {
  aboutSection,
  contactSection,
  differentialsSection,
  faqSection,
  howItWorksSection,
  servicesSection,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/tracking';
import LeadForm from './LeadForm';
import WhatsAppIcon from './WhatsAppIcon';

export function AboutSection() {
  if (!aboutSection.enabled) return null;

  return (
    <section id="quem-somos" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque-texto">
            {aboutSection.title}
          </span>
          <h2
            className="mt-2 font-serif font-bold leading-tight text-marca-escuro"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {aboutSection.subtitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-texto/80">
            {aboutSection.description}
          </p>
        </div>

        <div className="rounded-[8px] bg-marca-escuro p-7 text-white shadow-xl sm:p-8 lg:col-span-6">
          <h3 className="font-serif text-xl font-bold text-destaque">
            {aboutSection.highlightsTitle}
          </h3>
          <ul className="mt-6 space-y-5">
            {aboutSection.highlights.map((item) => (
              <li key={item.title} className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function DifferentialsSection() {
  if (!differentialsSection.enabled) return null;

  return (
    <section className="bg-marca py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque">
            {differentialsSection.eyebrow}
          </span>
          <h2
            className="mt-2 font-serif font-bold text-white"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {differentialsSection.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {differentialsSection.items.map((item) => (
            <div
              key={item.title}
              className="rounded-[8px] border border-white/10 bg-marca-escuro p-6 shadow-lg"
            >
              <Scale className="h-6 w-6 text-destaque" />
              <h3 className="mt-4 font-serif text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  if (!servicesSection.enabled) return null;

  return (
    <section id="areas" className="bg-claro py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque-texto">
            {servicesSection.eyebrow}
          </span>
          <h2
            className="mt-2 font-serif font-bold text-marca-escuro"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {servicesSection.title}
          </h2>
          <p className="mt-2 text-sm text-texto/75 sm:text-base">{servicesSection.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesSection.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-[8px] border border-marca-escuro/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[6px] bg-claro text-destaque-texto">
                  <Scale className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-bold text-marca-escuro">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-texto/75">{item.description}</p>
              </div>
              <a
                href="#contato"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-destaque-texto hover:opacity-80"
              >
                <span>Saiba mais</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const STEP_ICONS = {
  clipboard: ClipboardCheck,
  scan: FileSearch,
  shield: ShieldCheck,
  smile: Smile,
} as const;

export function HowItWorksSection() {
  if (!howItWorksSection.enabled) return null;

  return (
    <section id="como-funciona" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque-texto">
            Etapas
          </span>
          <h2
            className="mt-2 font-serif font-bold text-marca-escuro"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {howItWorksSection.title}
          </h2>
          <p className="mt-2 text-sm text-texto/75 sm:text-base">{howItWorksSection.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSection.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon as keyof typeof STEP_ICONS] ?? ClipboardCheck;
            return (
              <div
                key={step.number}
                className="rounded-[8px] border border-marca-escuro/10 bg-claro p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-marca-escuro text-sm font-bold text-white">
                    {step.number}
                  </span>
                  <Icon className="h-5 w-5 text-destaque-texto" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-marca-escuro">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-texto/75">{step.description}</p>
              </div>
            );
          })}
        </div>

        {howItWorksSection.note && (
          <div className="mt-8 rounded-[6px] border-l-4 border-destaque bg-claro px-5 py-4 text-sm font-medium text-marca-escuro">
            {howItWorksSection.note}
          </div>
        )}
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  if (!faqSection.enabled) return null;

  return (
    <section id="duvidas" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque-texto">
            Perguntas Frequentes
          </span>
          <h2
            className="mt-2 font-serif font-bold text-marca-escuro"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            {faqSection.title}
          </h2>
          <p className="mt-2 text-sm text-texto/75 sm:text-base">{faqSection.subtitle}</p>
        </div>

        <div className="mt-10 divide-y divide-marca-escuro/15 border-y border-marca-escuro/15">
          {faqSection.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-serif text-base font-bold text-marca-escuro sm:text-lg">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-destaque-texto transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-texto/80">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  if (!contactSection.enabled) return null;

  return (
    <section id="contato" className="bg-claro py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-destaque-texto">
              Contato
            </span>
            <h2
              className="mt-2 font-serif font-bold text-marca-escuro"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              {contactSection.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-texto/80">
              Envie sua solicitação pelo formulário ao lado ou fale diretamente pelo WhatsApp com sigilo e agilidade
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(whatsapp.messages.schedule)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { origin: 'contact_section' })}
            className="inline-flex items-center gap-2.5 rounded-[6px] bg-botao px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-colors hover:bg-botao-hover"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Atendimento pelo WhatsApp</span>
          </a>

          <div className="space-y-3 rounded-[8px] border border-marca-escuro/10 bg-white p-6 text-sm text-texto/85 shadow-sm">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-destaque-texto" />
              <span>{contactSection.address}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-destaque-texto" />
              <span>{contactSection.hours}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-destaque-texto" />
              <span>{contactSection.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-destaque-texto" />
              <span>{contactSection.email}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
