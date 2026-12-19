import {
  aboutSection,
  areasSection,
  contactSection,
  faqSection,
  howItWorksSection,
  testimonialsSection,
  whatsapp,
} from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import LeadForm from './LeadForm';

export function AreasSection() {
  if (!areasSection.enabled) return null;

  return (
    <section id="areas" className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
          {areasSection.eyebrow}
        </p>
        <h2
          className="mt-3 text-3xl font-semibold text-[#0B1628] sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {areasSection.title}
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {areasSection.items.map((item, idx) => (
            <div
              key={item.number}
              className={`border border-[#0B1628]/10 bg-white p-8 ${
                areasSection.items.length % 2 === 1 && idx === areasSection.items.length - 1
                  ? 'md:col-span-2'
                  : ''
              }`}
            >
              <span
                className="text-lg font-medium text-[#C5A059]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {item.number}
              </span>
              <h3
                className="mt-3 text-xl font-semibold text-[#0B1628]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  if (!aboutSection.enabled) return null;

  return (
    <section id="sobre" className="bg-[#EAE4D7] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="overflow-hidden border border-[#0B1628]/10 bg-[#DCD5C6]">
            <img
              src={aboutSection.image}
              alt={aboutSection.imageAlt}
              width={600}
              height={500}
              loading="lazy"
              className="h-[320px] w-full object-cover sm:h-[380px]"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
            {aboutSection.eyebrow}
          </p>
          <h2
            className="mt-3 text-3xl font-semibold leading-tight text-[#0B1628] sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {aboutSection.title}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            {aboutSection.description}
          </p>

          <ul className="mt-8 divide-y divide-[#0B1628]/15 border-t border-[#0B1628]/15">
            {aboutSection.highlights.map((item) => (
              <li key={item.title} className="py-4 text-sm font-medium text-[#0B1628]">
                {item.title}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  if (!testimonialsSection.enabled || testimonialsSection.items.length === 0) return null;

  return (
    <section id="recomendacoes" className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
          {testimonialsSection.eyebrow}
        </p>
        <h2
          className="mt-3 text-3xl font-semibold text-[#0B1628] sm:text-4xl"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {testimonialsSection.title}
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonialsSection.items.map((item) => (
            <blockquote key={item.author} className="border border-[#0B1628]/10 bg-white p-7">
              <p className="text-sm leading-relaxed text-slate-700">“{item.quote}”</p>
              <footer className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-[#0B1628]">{item.author}</p>
                <p className="text-xs text-slate-500">{item.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  if (!howItWorksSection.enabled) return null;

  return (
    <section id="como-funciona" className="bg-[#F5F1E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl font-semibold text-[#0B1628]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {howItWorksSection.title}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{howItWorksSection.subtitle}</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSection.steps.map((step) => (
            <div key={step.number} className="border border-[#0B1628]/10 bg-white p-6">
              <span className="text-lg font-semibold text-[#C5A059]">{step.number}</span>
              <h3 className="mt-2 text-base font-semibold text-[#0B1628]">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  if (!faqSection.enabled) return null;

  return (
    <section id="duvidas" className="bg-[#EAE4D7] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          className="text-3xl font-semibold text-[#0B1628]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {faqSection.title}
        </h2>
        <div className="mt-8 space-y-4">
          {faqSection.items.map((item) => (
            <details key={item.question} className="border border-[#0B1628]/10 bg-white p-5">
              <summary className="cursor-pointer text-sm font-semibold text-[#0B1628]">
                {item.question}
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
    <section id="contato" className="bg-[#0B1628] py-16 text-white sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C5A059]">
            {contactSection.eyebrow}
          </p>
          <h2
            className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {contactSection.title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
            {contactSection.subtitle}
          </p>
          <div className="mt-8">
            <a
              href={buildWhatsAppUrl(whatsapp.messages.schedule)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm bg-[#C5A059] px-6 py-3.5 text-sm font-semibold text-[#0B1628] transition-colors hover:bg-[#B58E45]"
            >
              {contactSection.ctaText}
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
