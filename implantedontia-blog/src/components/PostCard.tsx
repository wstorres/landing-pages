import { BlogPost } from '@/lib/posts';
import { CATEGORIES } from '@/content/categories';

interface PostCardProps {
  post: BlogPost;
  onNavigate: (path: string) => void;
}

export default function PostCard({ post, onNavigate }: PostCardProps) {
  const category = CATEGORIES[post.category];

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <a
        href={`/blog/${post.slug}`}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(`/blog/${post.slug}`);
        }}
        className="block overflow-hidden"
      >
        <img
          src={post.cover}
          alt={post.coverAlt}
          loading="lazy"
          width={600}
          height={340}
          className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </a>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-destaque">{category?.name || post.category}</span>
            <span>·</span>
            <span>{post.readingTimeMin} min de leitura</span>
            {post.draft && (
              <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                RASCUNHO
              </span>
            )}
          </div>

          <h3 className="mt-2 text-lg font-bold leading-snug text-marca">
            <a
              href={`/blog/${post.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/blog/${post.slug}`);
              }}
              className="hover:text-destaque"
            >
              {post.title}
            </a>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.description}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100">
          <a
            href={`/blog/${post.slug}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/blog/${post.slug}`);
            }}
            className="text-xs font-bold text-destaque hover:underline"
          >
            Ler artigo completo →
          </a>
        </div>
      </div>
    </article>
  );
}
