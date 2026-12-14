import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
if (!fs.existsSync(distDir)) process.exit(0);

const baseUrl = process.env.VITE_SITE_URL || 'https://implantereal.pages.dev';
const routes = ['/', '/blog', '/contato', '/privacidade'];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${baseUrl}${r}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>`
  )
  .join('\n')}
</urlset>`;

const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Blog Implante Real</title>
    <link>${baseUrl}/blog</link>
    <description>Conteúdo informativo sobre saúde bucal e implantes dentários.</description>
  </channel>
</rss>`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(distDir, 'rss.xml'), rss);
console.log('[generate-seo] sitemap.xml e rss.xml gerados em dist/.');
