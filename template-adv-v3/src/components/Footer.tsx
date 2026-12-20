import { BRAND_NAME, office } from '@/config';

export default function Footer() {
  const hasOab = office.oabNumber.trim() && office.oabSection.trim();
  const socialLinks = [
    { label: 'Instagram', url: office.social.instagram },
    { label: 'LinkedIn', url: office.social.linkedin },
    { label: 'Facebook', url: office.social.facebook },
  ].filter((item) => item.url.trim());

  return (
    <footer className="bg-[#021218] pb-24 pt-12 text-slate-300 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-3">
          <div>
            <p className="text-base font-bold text-white">{BRAND_NAME}</p>
            {office.legalName && (
              <p className="mt-1 text-sm text-slate-400">{office.legalName}</p>
            )}
            {hasOab && (
              <p className="mt-1 text-sm font-medium text-emerald-400">
                OAB/{office.oabSection} nº {office.oabNumber}
              </p>
            )}
          </div>

          <div className="space-y-1 text-sm">
            {office.address && <p>{office.address}</p>}
            {office.city && <p>{office.city}</p>}
            {office.hours && <p className="text-slate-400">{office.hours}</p>}
          </div>

          <div className="space-y-2 text-sm">
            {office.email && (
              <p>
                <a
                  href={`mailto:${office.email}`}
                  className="text-slate-300 transition hover:text-white"
                >
                  {office.email}
                </a>
              </p>
            )}
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-4 pt-1">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 transition hover:text-emerald-400"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-slate-400">
          {office.legalNotice}
        </p>
      </div>
    </footer>
  );
}
