/** Comprueba en dist/ que cada enlace, imagen, ancla y recurso interno existe. */
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const base = (process.env.BASE_PATH ?? '/web-design-showroom').replace(/\/$/, '');
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk('dist').filter((p) => p.endsWith('.html'));
const ids = new Map();
const idsOf = (file) => { if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(file); };
const errors = []; const external = new Set(); let total = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const refs = [...html.matchAll(/\s(?:href|src|data-src)="([^"]+)"/g)].map((m) => m[1]);
  for (const m of html.matchAll(/\s(?:srcset|data-srcset)="([^"]+)"/g)) refs.push(...m[1].split(',').map((x) => x.trim().split(' ')[0]));
  for (const ref of refs) {
    total++;
    if (/^(data:|mailto:|tel:)/.test(ref)) continue;
    if (/^https?:/.test(ref)) { external.add(ref); continue; }
    const [path, hash] = ref.replaceAll('&#38;', '&').replaceAll('&amp;', '&').split('#');
    const clean = path.split('?')[0];
    let file = page;
    if (clean) {
      if (base && !clean.startsWith(`${base}/`)) { errors.push(`${page}: ${ref} no lleva la ruta base`); continue; }
      file = join('dist', decodeURIComponent(clean.slice(base.length)));
      if (file.endsWith('/')) file += 'index.html';
      if (!existsSync(file)) { errors.push(`${page}: no existe ${ref}`); continue; }
    }
    if (hash && file.endsWith('.html') && !idsOf(file).has(hash)) errors.push(`${page}: falta el ancla ${ref}`);
  }
}
console.log(`${pages.length} páginas, ${total} referencias, ${errors.length} errores`);
console.log('Externas:', [...external].filter((x) => !x.includes(base)).join(', ') || 'ninguna');
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
