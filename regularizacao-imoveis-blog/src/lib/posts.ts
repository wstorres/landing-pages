export interface PostFrontmatter {
  title: string;
  slug: string;
  description: string;
  date: string;
  updated?: string;
  author: string;
  category: string;
  tags: string[];
  cover: string;
  coverAlt: string;
  featured?: boolean;
  draft?: boolean;
  reviewedBy?: string;
  sources?: string[];
  ctaTitle?: string;
  ctaText?: string;
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost extends PostFrontmatter {
  content: string;
  html: string;
  readingTimeMin: number;
  toc: TocItem[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const data: Record<string, unknown> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();

    if (val === 'true') data[key] = true;
    else if (val === 'false') data[key] = false;
    else if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { data, content: match[2].trim() };
}

function markdownToHtml(md: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const lines = md.split(/\r?\n/);
  const out: string[] = [];
  let inList = false;
  let inOrdered = false;

  const closeLists = () => {
    if (inList) {
      out.push('</ul>');
      inList = false;
    }
    if (inOrdered) {
      out.push('</ol>');
      inOrdered = false;
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeLists();
      continue;
    }
    if (trimmed.startsWith('## ')) {
      closeLists();
      const text = trimmed.slice(3).trim();
      const id = slugifyHeading(text);
      toc.push({ id, text, level: 2 });
      out.push(`<h2 id="${id}" class="mt-8 mb-3 text-2xl font-bold text-marca">${text}</h2>`);
    } else if (trimmed.startsWith('### ')) {
      closeLists();
      const text = trimmed.slice(4).trim();
      const id = slugifyHeading(text);
      toc.push({ id, text, level: 3 });
      out.push(`<h3 id="${id}" class="mt-6 mb-2 text-xl font-bold text-marca">${text}</h3>`);
    } else if (trimmed.startsWith('- ')) {
      if (!inList) {
        closeLists();
        out.push('<ul class="my-4 list-disc space-y-1.5 pl-6 text-slate-700">');
        inList = true;
      }
      out.push(`<li>${trimmed.slice(2)}</li>`);
    } else if (/^\d+\.\s/.test(trimmed)) {
      if (!inOrdered) {
        closeLists();
        out.push('<ol class="my-4 list-decimal space-y-1.5 pl-6 text-slate-700">');
        inOrdered = true;
      }
      out.push(`<li>${trimmed.replace(/^\d+\.\s/, '')}</li>`);
    } else {
      closeLists();
      out.push(`<p class="my-4 leading-relaxed text-slate-700">${trimmed}</p>`);
    }
  }
  closeLists();
  return { html: out.join('\n'), toc };
}

const rawModules = import.meta.glob('/src/content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const ALL_POSTS: BlogPost[] = Object.values(rawModules)
  .map((raw) => {
    const { data, content } = parseFrontmatter(raw);
    const { html, toc } = markdownToHtml(content);
    const words = content.split(/\s+/).filter(Boolean).length;
    const readingTimeMin = Math.max(1, Math.ceil(words / 200));

    return {
      title: String(data.title || ''),
      slug: String(data.slug || ''),
      description: String(data.description || ''),
      date: String(data.date || ''),
      updated: data.updated ? String(data.updated) : undefined,
      author: String(data.author || 'equipe-implante-real'),
      category: String(data.category || 'implantes-dentarios'),
      tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      cover: String(data.cover || '/images/hero-implante.jpg'),
      coverAlt: String(data.coverAlt || ''),
      featured: Boolean(data.featured),
      draft: Boolean(data.draft),
      reviewedBy: data.reviewedBy ? String(data.reviewedBy) : undefined,
      sources: Array.isArray(data.sources) ? (data.sources as string[]) : undefined,
      ctaTitle: data.ctaTitle ? String(data.ctaTitle) : undefined,
      ctaText: data.ctaText ? String(data.ctaText) : undefined,
      content,
      html,
      readingTimeMin,
      toc,
    };
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPublishedPosts(includeDrafts = import.meta.env.DEV): BlogPost[] {
  return ALL_POSTS.filter((p) => includeDrafts || !p.draft);
}

export function getPostBySlug(slug: string, includeDrafts = import.meta.env.DEV): BlogPost | undefined {
  return getPublishedPosts(includeDrafts).find((p) => p.slug === slug);
}
