import { WHATSAPP_MESSAGES } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function FinalCtaSection() {
  return (
    <section className="bg-gradient-to-r from-marca to-marca-escuro py-16 text-white sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Seu novo sorriso pode começar com uma avaliação.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
          Converse com nossa equipe pelo WhatsApp, tire suas dúvidas e agende um horário para avaliação individualizada.
        </p>
        <div className="mt-8">
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.default)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-botao px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-botao-hover hover:shadow-xl"
          >
            <WhatsAppIcon className="h-5 w-5" />
            <span>Agende sua avaliação pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
