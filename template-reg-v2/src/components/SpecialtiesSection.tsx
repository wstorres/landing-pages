import { specialtiesSection } from '@/config';

export default function SpecialtiesSection() {
  if (!specialtiesSection.enabled) return null;

  return (
    <section
      id="especialidades"
      className="bg-superficie-clara py-16 text-slate-800 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-l-4 border-destaque pl-4">
          <h2 className="text-2xl font-extrabold tracking-tight text-marca-escuro sm:text-3xl">
            {specialtiesSection.title}
          </h2>
        </div>

        <div className="space-y-4">
          {specialtiesSection.items.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/80 bg-white px-6 py-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="text-base font-bold text-marca-escuro sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
