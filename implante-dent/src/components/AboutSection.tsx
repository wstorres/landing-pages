import { CheckCircle2 } from 'lucide-react';
import { ABOUT_DATA } from '@/config';

export default function AboutSection() {
  return (
    <section id="clinica" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
            <img
              src={ABOUT_DATA.image}
              alt={ABOUT_DATA.imageAlt}
              loading="lazy"
              className="h-[340px] w-full object-cover sm:h-[420px]"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <span className="text-xs font-bold uppercase tracking-widest text-destaque">
            {ABOUT_DATA.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-marca sm:text-4xl">
            {ABOUT_DATA.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {ABOUT_DATA.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT_DATA.highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-4 transition-colors hover:border-teal-200 hover:bg-teal-50/30"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-destaque" />
                  <div>
                    <h3 className="text-sm font-bold text-marca">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
