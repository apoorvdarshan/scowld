// Canonical URLs come from the pages; release dates come from their content metadata.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));
const entries = [];
for (const path of readdirSync(root, { recursive: true }).sort()) {
  if (!path.endsWith('.html')) continue;
  const page = readFileSync(join(root, path), 'utf8');
  const url = page.match(/<link rel="canonical" href="([^"]+)"/);
  if (!url) continue;
  const date = page.match(/<meta name="revised" content="(\d{4}-\d{2}-\d{2})"/);
  if (!date) throw new Error(`Missing revision date: ${path}`);
  entries.push(`  <url><loc>${url[1]}</loc><lastmod>${date[1]}</lastmod></url>`);
}
writeFileSync(join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
