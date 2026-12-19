import { MessageCircle } from 'lucide-react';
import { CTA_FINAL, whatsappUrl, WHATSAPP_MESSAGES } from '@/config';
import LeadForm from '@/components/LeadForm';

export default function CtaFinal() {
  return (
    <section id="contato" className="relative border-t border-surface-line py-16 sm:py-20">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {CTA_FINAL.titulo}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {CTA_FINAL.subtitulo}
          </p>
          <a
            href={whatsappUrl(WHATSAPP_MESSAGES.ctaFinal)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-md bg-cta px-6 py-4 text-base font-semibold text-cta-ink transition-colors duration-200 hover:bg-cta-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {CTA_FINAL.botaoWhats}
          </a>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}
