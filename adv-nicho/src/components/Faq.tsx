import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ } from '@/config';

export default function Faq() {
  const [aberto, setAberto] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h2 className="text-center text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {FAQ.titulo}
        </h2>

        <div className="mt-10 space-y-3">
          {FAQ.itens.map((item, i) => {
            const isOpen = aberto === i;
            return (
              <div
                key={item.pergunta}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  id={`faq-pergunta-${i}`}
                  onClick={() => setAberto(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-resposta-${i}`}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-white/[0.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {item.pergunta}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-resposta-${i}`}
                  role="region"
                  aria-labelledby={`faq-pergunta-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-5"
                >
                  <p className="text-sm leading-relaxed text-gray-300">{item.resposta}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
