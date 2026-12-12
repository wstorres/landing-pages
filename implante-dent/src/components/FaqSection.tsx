import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_DATA } from '@/config';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            Dúvidas Frequentes
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-marca sm:text-4xl">
            Perguntas frequentes sobre implantes
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Esclareça as principais dúvidas antes de agendar a sua avaliação.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold text-marca transition-colors hover:bg-slate-50"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-destaque transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
