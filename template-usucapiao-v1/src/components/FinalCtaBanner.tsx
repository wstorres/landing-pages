import { MessageCircle } from 'lucide-react';
import { finalCtaSection, whatsapp } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function FinalCtaBanner() {
  if (!finalCtaSection.enabled) return null;

  const whatsappUrl = buildWhatsAppUrl(whatsapp.messages.schedule);

  return (
    <section className="bg-marca-escuro py-16 text-center text-white sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {finalCtaSection.title}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {finalCtaSection.subtitle}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#contato"
            className="inline-flex items-center justify-center rounded-full bg-destaque px-7 py-3.5 text-sm font-bold text-marca-escuro shadow-lg transition hover:bg-destaque/90"
          >
            {finalCtaSection.primaryButtonText}
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-600"
          >
            <MessageCircle className="h-4 w-4" />
            {finalCtaSection.whatsappButtonText}
          </a>
        </div>
      </div>
    </section>
  );
}
