import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import {
  HERO_BADGE,
  HERO_BG_IMAGE,
  HERO_SUBTITLE,
  HERO_TITLE,
  HERO_TRUST_BADGES,
  theme,
} from '@/config';
import LeadForm from './LeadForm';

// Escolhe texto branco ou escuro conforme a cor do fundo do botão
function readableOn(hex: string) {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? theme.dark : '#FFFFFF';
}

export default function Hero() {
  const light = theme.heroLight === true;
  const titleColor = theme.heroTitle ?? (light ? theme.text : '#FFFFFF');
  const mutedColor = theme.heroSubtitle ?? (light ? theme.textMuted : '#CBD5E1');
  const highlight = theme.heroHighlight ?? (light ? theme.accentText : theme.accent);
  const outline = `color-mix(in srgb, ${titleColor} 25%, transparent)`;

  const gradientFrom = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroFrom} ${light ? '88%' : '82%'}, transparent)`
    : theme.heroFrom;
  const gradientVia = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroVia} ${light ? '84%' : '76%'}, transparent)`
    : theme.heroVia;
  const gradientTo = HERO_BG_IMAGE
    ? `color-mix(in srgb, ${theme.heroTo} ${light ? '88%' : '82%'}, transparent)`
    : theme.heroTo;
  const gradient = `linear-gradient(${theme.heroAngle}, ${gradientFrom} 0%, ${gradientVia} 50%, ${gradientTo} 100%)`;
  const glows = [
    `radial-gradient(ellipse 55% 60% at 15% 88%, color-mix(in srgb, ${theme.accent} 18%, transparent) 0%, transparent 70%)`,
    `radial-gradient(ellipse 50% 55% at 58% 18%, color-mix(in srgb, ${theme.primary} 60%, transparent) 0%, transparent 72%)`,
    `radial-gradient(ellipse 45% 60% at 92% 65%, color-mix(in srgb, ${theme.accent} 14%, transparent) 0%, transparent 75%)`,
  ];
  const bgLayers = [
    ...(light ? [gradient] : [...glows, gradient]),
    ...(HERO_BG_IMAGE ? [`url('${HERO_BG_IMAGE}')`] : []),
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-marca-escuro py-14 sm:py-20 lg:py-24"
      style={{
        backgroundColor: theme.heroFrom,
        color: titleColor,
        backgroundImage: bgLayers.join(', '),
        ...(HERO_BG_IMAGE ? { backgroundSize: 'cover', backgroundPosition: 'center' } : {}),
      }}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          {HERO_BADGE && (
            <span
              className="inline-block rounded-full border border-destaque px-4 py-1.5 text-xs font-medium transition-colors"
              style={{ color: titleColor }}
            >
              {HERO_BADGE}
            </span>
          )}

          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block" style={{ color: titleColor }}>
              {HERO_TITLE.line1}
            </span>
            <span className="block" style={{ color: highlight }}>
              {HERO_TITLE.line2}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg" style={{ color: mutedColor }}>
            {HERO_SUBTITLE}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://qualifica-leads.upndata.workers.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-destaque px-6 py-3.5 text-sm font-bold shadow-lg transition-all hover:brightness-90"
              style={{ color: readableOn(theme.accent) }}
            >
              <Calendar className="h-4 w-4" />
              <span>Agende com Especialista</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#formulario-lead"
              onClick={(e) => {
                e.preventDefault();
                const formEl = document.getElementById('formulario-lead');
                if (formEl) {
                  formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  formEl.classList.remove('animate-form-shake');
                  void formEl.offsetWidth;
                  formEl.classList.add('animate-form-shake');
                  const nomeInput =
                    (document.getElementById('field-nome') as HTMLInputElement | null) ||
                    formEl.querySelector<HTMLInputElement>('input[type="text"], input:not([type="hidden"])');
                  if (nomeInput) {
                    nomeInput.focus({ preventScroll: true });
                    nomeInput.select();
                    setTimeout(() => {
                      nomeInput.focus({ preventScroll: true });
                      nomeInput.select();
                    }, 300);
                  }
                }
              }}
              className="inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
              style={{ color: titleColor, borderColor: outline }}
            >
              <span>Solicitar Análise</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <ul
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium sm:text-sm"
            style={{ color: mutedColor }}
          >
            {HERO_TRUST_BADGES.map((badge) => (
              <li key={badge} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-destaque" />
                <span>{badge}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}