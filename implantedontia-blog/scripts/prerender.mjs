import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const staticRoutes = [
  { route: '/blog', title: 'Blog Implante Real — Saúde Bucal e Implantes Dentários' },
  { route: '/contato', title: 'Contato e Agendamento — Implante Real' },
  { route: '/privacidade', title: 'Aviso de Privacidade (LGPD) — Implante Real' },
];

for (const item of staticRoutes) {
  const dir = path.join(distDir, item.route.slice(1));
  fs.mkdirSync(dir, { recursive: true });
  const html = indexHtml.replace(/<title>.*?<\/title>/, `<title>${item.title}</title>`);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

fs.writeFileSync(path.join(distDir, '404.html'), indexHtml);
console.log('[prerender] Rotas estáticas e 404.html geradas em dist/.');
