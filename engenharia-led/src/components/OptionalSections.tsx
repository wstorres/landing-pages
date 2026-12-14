import {
  ChevronDown,
  ClipboardCheck,
  Clock,
  Mail,
  MapPin,
  Phone,
  ScanLine,
  ShieldCheck,
  Smile,
} from 'lucide-react';
import { aboutSection, contactSection, faqSection, howItWorksSection } from '@/config';

const STEP_ICONS: Record<string, typeof ClipboardCheck> = {
  clipboard: ClipboardCheck,
  scan: ScanLine,
  shield: ShieldCheck,
  smile: Smile,
};

export function AboutSection() {
  if (!aboutSection.enabled) return null;

  return (
    <section id="quem-somos" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-extrabold text-marca sm:text-3xl">
            {aboutSection.title}
          </h2>
          <p className="mt-2 text-sm font-medium text-destaque sm:text-base">
            {aboutSection.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            {aboutSection.description}
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {aboutSection.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
            >
              <h3 className="text-base font-bold text-marca">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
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
    <section id="como-funciona" className="bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-marca sm:text-3xl">
            {howItWorksSection.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{howItWorksSection.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorksSection.steps.map((step) => {
            const Icon = STEP_ICONS[step.icon] || ClipboardCheck;
            return (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-marca text-sm font-extrabold text-white">
                    {step.number}
                  </span>
                  <Icon className="h-5 w-5 text-destaque" />
                </div>
                <h3 className="mt-4 text-base font-bold text-marca">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  if (!faqSection.enabled) return null;

  return (
    <section id="duvidas" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-marca sm:text-3xl">{faqSection.title}</h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">{faqSection.subtitle}</p>
        </div>

        <div className="mt-8 space-y-3">
          {faqSection.items.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-slate-200 bg-slate-50/60 p-4 open:bg-white open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-marca">
                <span className="text-sm sm:text-base">{item.question}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-destaque transition-transform group-open:rotate-180" />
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

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    contactSection.address
  )}`;

  return (
    <section id="contato" className="bg-slate-50 py-14 sm:py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-marca">{contactSection.title}</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="space-y-3 text-sm text-slate-700">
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

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-marca px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                <MapPin className="h-4 w-4" />
                <span>Como chegar</span>
              </a>
            </div>

            {contactSection.mapEmbedUrl && (
              <iframe
                src={contactSection.mapEmbedUrl}
                title="Mapa de localização"
                loading="lazy"
                className="h-56 w-full rounded-xl border border-slate-200"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
