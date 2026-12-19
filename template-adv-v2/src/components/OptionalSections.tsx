import { ChevronDown, Mail, MapPin, Clock, Phone, ArrowRight } from 'lucide-react';
import { aboutSection, contactSection, faqSection, howItWorksSection, whatsapp } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import LeadForm from './LeadForm';

export function AboutSection() {
  if (!aboutSection.enabled) return null;

  return (
    <section id="quem-somos" className="bg-superficie-clara py-16 text-slate-800 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          {aboutSection.image && (
            <div className="mb-6 w-64 overflow-hidden rounded-2xl border-2 border-destaque/50 bg-white p-1.5 shadow-md sm:w-72">
              <img
                src={aboutSection.image}
                alt={aboutSection.imageAlt || aboutSection.title}
                width={800}
                height={800}
                loading="lazy"
                className="h-64 w-full rounded-xl object-cover sm:h-72"
              />
            </div>
          )}
          <span className="text-xs font-bold uppercase tracking-widest text-destaque-texto">
            Quando buscar orientação
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-marca-escuro sm:text-4xl">
            {aboutSection.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            {aboutSection.description}
          </p>
        </div>

        <div className="grid gap-4 lg:col-span-7">
          {aboutSection.highlightsTitle && (
            <div className="mb-2 border-l-4 border-destaque pl-4">
              <h3 className="text-2xl font-black tracking-tight text-marca-escuro sm:text-3xl">
                {aboutSection.highlightsTitle}
              </h3>
            </div>
          )}
          {aboutSection.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200/80 border-l-4 border-l-transparent bg-white p-5 shadow-sm transition-all hover:border-l-destaque hover:shadow-md"
            >
              <h4 className="text-base font-bold text-marca-escuro">{item.title}</h4>
              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  if (!howItWorksSection.enabled) return null;

  return (
    <section id="como-funciona" className="border-t border-slate-200/80 bg-white py-16 text-slate-800 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque-texto">
            Atuação
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-marca-escuro sm:text-4xl">{howItWorksSection.title}</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{howItWorksSection.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSection.steps.map((step) => (
            <div
              key={step.number}
              className="group rounded-2xl border border-slate-200/80 bg-superficie-clara/50 p-6 shadow-sm transition-colors hover:border-destaque/40"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-destaque bg-transparent text-sm font-extrabold text-destaque-texto transition-colors duration-200 group-hover:bg-destaque group-hover:text-marca-escuro">
                {step.number}
              </span>
              <h3 className="mt-4 text-base font-bold text-marca-escuro">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200/80 bg-superficie-clara/50 p-6 text-marca-escuro shadow-sm sm:flex sm:items-center sm:justify-between sm:p-8">
          <div>
            <h3 className="text-xl font-extrabold">Precisa de orientação para o seu caso?</h3>
            <p className="mt-1 text-sm font-medium text-marca-escuro/80">
              Converse diretamente com nossa equipe pelo WhatsApp ou preencha o formulário abaixo.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(whatsapp.messages.schedule)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-marca-escuro px-6 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 sm:mt-0"
          >
            <span>Falar no WhatsApp</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  if (!faqSection.enabled) return null;

  return (
    <section id="duvidas" className="bg-superficie-clara py-16 text-slate-800 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-marca-escuro">{faqSection.title}</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{faqSection.subtitle}</p>
        </div>

        <div className="mt-8 space-y-3">
          {faqSection.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-marca-escuro">
                <span className="text-sm sm:text-base">{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-destaque-texto transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  if (!contactSection.enabled) return null;

  return (
    <section id="contato" className="bg-marca py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-4 lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            Contato
          </span>
          <h2 className="text-3xl font-extrabold">{contactSection.title}</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Envie sua solicitação pelo formulário ao lado para nossa equipe retornar com sigilo e agilidade.
          </p>

          <div className="space-y-3 pt-2 text-sm text-slate-300">
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-destaque" />
              <span>{contactSection.address}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-destaque" />
              <span>{contactSection.hours}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-destaque" />
              <span>{contactSection.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-destaque" />
              <span>{contactSection.email}</span>
            </p>
          </div>
        </div>

        <div className="text-slate-800 lg:col-span-7">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
