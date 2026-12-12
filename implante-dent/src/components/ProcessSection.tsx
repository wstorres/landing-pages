import { PROCESS_STEPS } from '@/config';

export default function ProcessSection() {
  return (
    <section id="como-funciona" className="bg-marca py-16 text-white sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-300">
            Passo a Passo
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Como funciona o tratamento
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Um processo estruturado para oferecer segurança e clareza em cada etapa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-destaque text-sm font-extrabold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-teal-200/90">
          * As etapas, indicações clínicas e prazos de cicatrização dependem da avaliação individual de cada paciente.
        </p>
      </div>
    </section>
  );
}
