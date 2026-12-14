import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { BLOG_CONFIG } from '@/config';
import { CATEGORIES } from '@/content/categories';
import { getPublishedPosts } from '@/lib/posts';
import { trackEvent } from '@/lib/tracking';
import PostCard from '@/components/PostCard';

interface BlogIndexProps {
  categoryFilter?: string;
  onNavigate: (path: string) => void;
}

export default function BlogIndex({ categoryFilter, onNavigate }: BlogIndexProps) {
  const [query, setQuery] = useState('');
  const allPosts = getPublishedPosts();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return allPosts.filter((p) => {
      if (categoryFilter && p.category !== categoryFilter) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.description} ${p.tags.join(' ')}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    });
  }, [allPosts, categoryFilter, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-marca sm:text-4xl">
          {categoryFilter ? CATEGORIES[categoryFilter]?.name || categoryFilter : BLOG_CONFIG.name}
        </h1>
        <p className="mt-2 text-base text-slate-600">{BLOG_CONFIG.description}</p>
      </div>

      {/* Busca interna e filtros */}
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.length === 1) trackEvent('search_used');
            }}
            placeholder="Buscar artigos..."
            aria-label="Buscar artigos no blog"
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-destaque focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              !categoryFilter ? 'bg-marca text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Todos
          </button>
          {Object.values(CATEGORIES).map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onNavigate(`/categoria/${cat.slug}`)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                categoryFilter === cat.slug
                  ? 'bg-marca text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base font-semibold text-marca">Em breve, novos artigos.</p>
          <p className="mt-1 text-sm text-slate-600">
            Nenhum artigo publicado corresponde ao filtro selecionado.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {filtered.map((post) => (
            <PostCard key={post.slug} post={post} onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}
