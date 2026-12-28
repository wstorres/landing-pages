import { Award, CheckCircle2, FileCheck2, ShieldCheck, Star, Users } from 'lucide-react';
import { authorityConfig } from '@/config';

export default function AuthoritySection() {
  const {
    badge,
    title,
    subtitle,
    numbers,
    team,
    testimonials,
    resolvedCases,
    clientLogos,
    transparency,
  } = authorityConfig;

  const hasNumbers = numbers && numbers.length > 0;
  const hasTeam = team && team.length > 0;
  const hasTestimonials = testimonials && testimonials.length > 0;
  const hasResolvedCases = resolvedCases && resolvedCases.length > 0;
  const hasClientLogos = clientLogos && clientLogos.length > 0;

  const transparencyItems = [
    { label: 'O que está incluso', value: transparency?.incluso },
    { label: 'O que não está incluso', value: transparency?.naoIncluso },
    { label: 'Acompanhamento', value: transparency?.acompanhamento },
    { label: 'Contrato', value: transparency?.contrato },
    { label: 'Proteção de dados', value: transparency?.protecaoDeDados },
  ].filter((item) => Boolean(item.value && item.value.trim()));

  const hasTransparency = transparencyItems.length > 0;

  if (
    !hasNumbers &&
    !hasTeam &&
    !hasTestimonials &&
    !hasResolvedCases &&
    !hasClientLogos &&
    !hasTransparency
  ) {
    return null;
  }

  return (
    <section
      id="autoridade"
      aria-labelledby="autoridade-heading"
      className="relative overflow-hidden bg-[#EEF2F6] py-16 text-slate-900 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-destaque/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-marca-claro/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-destaque-texto/30 bg-destaque-texto/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-destaque-texto">
              <Award className="h-3.5 w-3.5" />
              {badge}
            </span>
          )}
          <h2
            id="autoridade-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {subtitle}
            </p>
          )}
        </div>

        {hasNumbers && (
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {numbers.map((item) => (
              <div
                key={item.label}
                className="group relative rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-all duration-200 hover:border-destaque/40 hover:shadow-md"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-destaque/15 text-destaque">
                  {item.icon === 'star' ? (
                    <Star className="h-5 w-5 fill-destaque text-destaque" />
                  ) : item.icon === 'users' ? (
                    <Users className="h-5 w-5" />
                  ) : (
                    <ShieldCheck className="h-5 w-5" />
                  )}
                </div>
                <p className="text-3xl font-extrabold tracking-tight text-destaque sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">{item.label}</p>
                {item.detail && (
                  <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
                )}
              </div>
            ))}
          </div>
        )}

        {hasTeam && (
          <div className="mt-12">
            <h3 className="text-center text-sm font-bold uppercase tracking-wider text-destaque">
              Responsáveis Técnicos
            </h3>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {team.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:flex-row sm:items-start"
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover ring-2 ring-destaque/40"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-destaque/15 text-lg font-extrabold text-destaque ring-1 ring-destaque/30">
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-white">{member.name}</h4>
                      {member.partner && (
                        <span className="rounded-full bg-destaque/20 px-2.5 py-0.5 text-[11px] font-semibold text-destaque">
                          Parceiro
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-destaque">{member.role}</p>
                    {member.registration && (
                      <p className="mt-1 text-xs text-slate-400">{member.registration}</p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {member.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {hasTestimonials && (
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="text-sm leading-relaxed text-slate-200">"{t.text}"</p>
                <footer className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-white">{t.name}</span>
                  {t.link && (
                    <a
                      href={t.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-destaque hover:underline"
                    >
                      Ver referência
                    </a>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        )}

        {hasResolvedCases && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-destaque">
              <FileCheck2 className="h-4 w-4" />
              Casos Resolvidos
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {resolvedCases.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-destaque" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {hasClientLogos && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 opacity-80">
            {clientLogos.map((logo) => (
              <span
                key={logo}
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200"
              >
                {logo}
              </span>
            ))}
          </div>
        )}

        {hasTransparency && (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-destaque">
              Transparência no Atendimento
            </h3>
            <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {transparencyItems.map((item) => (
                <div key={item.label} className="rounded-xl bg-white/5 p-4">
                  <dt className="text-xs font-bold text-destaque">{item.label}</dt>
                  <dd className="mt-1 text-sm text-slate-200">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
