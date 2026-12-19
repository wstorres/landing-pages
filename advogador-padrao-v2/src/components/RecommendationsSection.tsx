import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { recomendacoes, type RecomendacaoItem } from '@/config';

function parseDateValue(value?: string): number {
  if (!value) return 0;
  const normalized = /^\d{4}-\d{2}$/.test(value) ? `${value}-01` : value;
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatDateLabel(value?: string): string {
  if (!value) return '';
  if (/^\d{4}-\d{2}$/.test(value)) {
    const [year, month] = value.split('-');
    return `${month}/${year}`;
  }
  const parsed = Date.parse(value);
  if (!Number.isNaN(parsed)) {
    return new Intl.DateTimeFormat('pt-BR', {
      month: 'short',
      year: 'numeric',
    }).format(new Date(parsed));
  }
  return value;
}

function useCardsPerView(desktopCount: number): number {
  const safeDesktop = Math.max(1, desktopCount || 3);

  const getCount = () => {
    if (typeof window === 'undefined') return safeDesktop;
    if (window.innerWidth >= 1024) return safeDesktop;
    if (window.innerWidth >= 640) return Math.min(2, safeDesktop);
    return 1;
  };

  const [perView, setPerView] = useState<number>(getCount);

  useEffect(() => {
    const handleResize = () => setPerView(getCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [safeDesktop]);

  return perView;
}

export default function RecommendationsSection() {
  if (!recomendacoes.enabled) return null;

  const [items, setItems] = useState<RecomendacaoItem[]>(recomendacoes.itens);
  const [currentPage, setCurrentPage] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (recomendacoes.fonte !== 'google') {
      setItems(recomendacoes.itens);
      return;
    }

    let active = true;

    fetch('/api/avaliacoes')
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao buscar avaliações');
        return res.json();
      })
      .then((data: { itens?: RecomendacaoItem[] }) => {
        if (!active) return;
        if (Array.isArray(data?.itens) && data.itens.length > 0) {
          setItems(
            data.itens.map((item) => ({
              ...item,
              origem: item.origem || 'Google',
            })),
          );
        } else {
          setItems(recomendacoes.itens);
        }
      })
      .catch(() => {
        if (active) setItems(recomendacoes.itens);
      });

    return () => {
      active = false;
    };
  }, []);

  const maxItems = Math.max(1, recomendacoes.maxItens || 6);

  const visibleList = useMemo(() => {
    return [...items]
      .sort((a, b) => parseDateValue(b.data) - parseDateValue(a.data))
      .slice(0, maxItems);
  }, [items, maxItems]);

  const perView = useCardsPerView(recomendacoes.porVista || 3);
  const totalPages = Math.max(1, Math.ceil(visibleList.length / perView));
  const showArrows = visibleList.length > 3 && totalPages > 1;

  useEffect(() => {
    setCurrentPage((prev) => (prev >= totalPages ? 0 : prev));
  }, [totalPages]);

  if (visibleList.length === 0) return null;

  const goPrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const goNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const startIndex = currentPage * perView;
  const pageItems = visibleList.slice(startIndex, startIndex + perView);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null || !showArrows) return;
    const delta = touchStartX.current - touchEndX.current;
    if (Math.abs(delta) > 50) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      id="recomendacoes"
      className="bg-white py-16 text-slate-800 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-destaque-texto">
              {recomendacoes.rotulo}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-marca-escuro sm:text-4xl">
              {recomendacoes.titulo}
            </h2>
          </div>

          {showArrows && (
            <div className="flex items-center gap-3">
              <span
                className="text-sm font-semibold tabular-nums text-slate-700"
                aria-live="polite"
              >
                {currentPage + 1} de {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Ver recomendações anteriores"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-marca-escuro shadow-sm transition-colors hover:border-destaque hover:bg-destaque hover:text-marca-escuro focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque motion-reduce:transition-none"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Ver próximas recomendações"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-marca-escuro shadow-sm transition-colors hover:border-destaque hover:bg-destaque hover:text-marca-escuro focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque motion-reduce:transition-none"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {pageItems.map((item, idx) => {
            const rating =
              typeof item.nota === 'number' && item.nota > 0
                ? Math.min(5, Math.round(item.nota))
                : 0;
            const dateLabel = formatDateLabel(item.data);

            return (
              <article
                key={`${item.nome}-${startIndex + idx}`}
                className="flex h-full min-h-[250px] flex-col rounded-xl border border-slate-200/80 border-l-4 border-l-transparent bg-white p-6 shadow-sm transition-all hover:border-l-destaque hover:shadow-md motion-reduce:transition-none"
              >
                <div className="flex items-start justify-between gap-3">
                  <Quote
                    className="h-7 w-7 shrink-0 text-destaque"
                    aria-hidden="true"
                  />
                  {rating > 0 && (
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`Nota ${rating} de 5`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className={`h-4 w-4 ${
                            starIdx < rating
                              ? 'fill-destaque text-destaque'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700 line-clamp-5 sm:text-base">
                  {item.texto}
                </p>

                <div className="mt-6 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-marca-escuro">{item.nome}</p>
                    {(dateLabel || item.origem) && (
                      <p className="mt-0.5 text-xs text-slate-600">
                        {[dateLabel, item.origem].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {showArrows && (
          <div
            className="mt-8 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Grupos de recomendações"
          >
            {Array.from({ length: totalPages }).map((_, pageIdx) => {
              const isActive = pageIdx === currentPage;
              return (
                <button
                  key={pageIdx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ir para o grupo ${pageIdx + 1} de ${totalPages}`}
                  onClick={() => setCurrentPage(pageIdx)}
                  className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destaque motion-reduce:transition-none ${
                    isActive
                      ? 'w-12 bg-destaque'
                      : 'w-8 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
