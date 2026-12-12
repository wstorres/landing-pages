import { ArrowRight } from 'lucide-react';
import { TREATMENTS_DATA, WHATSAPP_MESSAGES } from '@/config';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export default function TreatmentsSection() {
  return (
    <section id="tratamentos" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            Tratamentos
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-marca sm:text-4xl">
            Soluções em implantodontia para cada necessidade
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Conheça as principais opções de tratamento avaliadas de forma individualizada.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS_DATA.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-teal-300 hover:bg-white hover:shadow-md"
            >
              <div>
                <h3 className="text-xl font-bold text-marca">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/70">
                <a
                  href={buildWhatsAppUrl(WHATSAPP_MESSAGES.treatment(item.title))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-destaque transition-colors hover:text-botao-hover"
                >
                  <span>Saber mais sobre este tratamento</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
