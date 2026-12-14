import fs from 'node:fs';
import path from 'node:path';

const postsDir = path.resolve(process.cwd(), 'src', 'content', 'posts');
const files = fs.existsSync(postsDir) ? fs.readdirSync(postsDir).filter((f) => f.endsWith('.md')) : [];

const slugs = new Set();
let errors = 0;

for (const file of files) {
  const raw = fs.readFileSync(path.join(postsDir, file), 'utf-8');
  const slugMatch = raw.match(/^slug:\s*"?([^"\r\n]+)"?/m);
  const titleMatch = raw.match(/^title:\s*"?([^"\r\n]+)"?/m);
  const coverAltMatch = raw.match(/^coverAlt:\s*"?([^"\r\n]+)"?/m);

  if (!titleMatch) {
    console.error(`[ERRO] ${file}: falta "title" no frontmatter.`);
    errors++;
  }
  if (!slugMatch) {
    console.error(`[ERRO] ${file}: falta "slug" no frontmatter.`);
    errors++;
  } else {
    const slug = slugMatch[1].trim();
    if (slugs.has(slug)) {
      console.error(`[ERRO] ${file}: slug duplicado "${slug}".`);
      errors++;
    }
    slugs.add(slug);
  }
  if (!coverAltMatch) {
    console.error(`[ERRO] ${file}: falta "coverAlt" no frontmatter.`);
    errors++;
  }
}

if (errors > 0) {
  process.exit(1);
}
console.log(`[content:check] ${files.length} post(s) validados com sucesso.`);
