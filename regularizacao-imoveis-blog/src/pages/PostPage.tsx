import { useEffect } from 'react';
import { BLOG_CONFIG, WHATSAPP_MESSAGES } from '@/config';
import { AUTHORS } from '@/content/authors';
import { CATEGORIES } from '@/content/categories';
import { getPostBySlug, getPublishedPosts } from '@/lib/posts';
import { setSourcePostSlug } from '@/lib/attribution';
import { trackEvent } from '@/lib/tracking';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import PostCard from '@/components/PostCard';

export default function PostPage({
  slug,
  onNavigate,
}: {
  slug: string;
  onNavigate: (path: string) => void;
}) {
  const post = getPostBySlug(slug);

  useEffect(() => {
    if (!post) return;
    trackEvent('post_view', { slug: post.slug, category: post.category });
  }, [post]);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold text-marca">Artigo não encontrado</h1>
        <button
          type="button"
          onClick={() => onNavigate('/blog')}
          className="mt-4 rounded-xl bg-marca px-5 py-2.5 text-sm font-semibold text-white"
        >
          Voltar ao blog
        </button>
      </div>
    );
  }

  const author = AUTHORS[post.author];
  const category = CATEGORIES[post.category];
  const related = getPublishedPosts()
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
        <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="hover:underline">
          Início
        </a>{' '}
        &gt;{' '}
        <a href="/blog" onClick={(e) => { e.preventDefault(); onNavigate('/blog'); }} className="hover:underline">
          Blog
        </a>{' '}
        &gt; <span>{category?.name || post.category}</span>
      </nav>

      <header className="mt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-destaque">
          {category?.name || post.category}
        </span>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-marca sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-xs text-slate-500">
          Publicado em {post.date} · {post.readingTimeMin} min de leitura · Por {author?.name || post.author}
        </p>
      </header>

      <img
        src={post.cover}
        alt={post.coverAlt}
        width={900}
        height={480}
        className="mt-6 h-[260px] w-full rounded-2xl object-cover sm:h-[380px]"
      />

      {/* Aviso informativo obrigatório (segmento regulado) */}
      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
        {BLOG_CONFIG.informativeNotice}
      </div>

      {/* Sumário */}
      {BLOG_CONFIG.showToc && post.toc.length >= 2 && (
        <aside className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-bold text-marca">Neste artigo</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {post.toc.map((item) => (
              <li key={item.id} className={item.level === 3 ? 'pl-4' : ''}>
                <a href={`#${item.id}`} className="hover:text-destaque hover:underline">
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {/* Conteúdo */}
      <div
        className="mt-8 text-base"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {/* Caixa de CTA para /contato?origem=slug */}
      <div className="mt-10 rounded-2xl bg-marca p-6 text-white sm:p-8">
        <h2 className="text-xl font-extrabold">{post.ctaTitle || 'Agende sua avaliação'}</h2>
        <p className="mt-2 text-sm text-slate-200">
          {post.ctaText || 'Converse com nossa equipe para tirar suas dúvidas.'}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`/contato?origem=${post.slug}`}
            onClick={(e) => {
              e.preventDefault();
              setSourcePostSlug(post.slug);
              trackEvent('post_cta_click', { slug: post.slug });
              onNavigate(`/contato?origem=${post.slug}`);
            }}
            className="rounded-xl bg-botao px-5 py-3 text-sm font-bold text-white hover:bg-botao-hover"
          >
            Agendar avaliação
          </a>
          <a
            href={buildWhatsAppUrl(WHATSAPP_MESSAGES.post(post.title))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'post_cta', slug: post.slug })}
            className="rounded-xl border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
          >
            Falar pelo WhatsApp
          </a>
        </div>
      </div>

      {/* Relacionados */}
      {BLOG_CONFIG.showRelatedPosts && related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-marca">Artigos relacionados</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {related.map((r) => (
              <PostCard key={r.slug} post={r} onNavigate={onNavigate} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
