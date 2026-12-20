import { ArrowDownRight } from 'lucide-react';
import { BRAND_NAME, office, topBar } from '@/config';

export default function Header() {
  const scrollToQuiz = () => {
    const el = document.getElementById('quiz');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {topBar.enabled && topBar.text && (
        <div className="bg-slate-950 px-4 py-2 text-center text-xs font-medium text-slate-200">
          {topBar.text}
        </div>
      )}
      <div className="border-b border-white/10 bg-[#021218]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3">
            {office.logoPath && (
              <img
                src={office.logoPath}
                alt={BRAND_NAME}
                className="h-9 w-9 object-contain"
              />
            )}
            <span className="text-base font-bold tracking-tight text-white sm:text-lg">
              {BRAND_NAME}
            </span>
          </a>

          <button
            type="button"
            onClick={scrollToQuiz}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            Analisar meu caso
            <ArrowDownRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
