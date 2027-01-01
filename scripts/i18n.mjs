/**
 * Comprueba que todo lo visible tenga traducción al inglés. Necesita una compilación previa (npm run build).
 *   npm run test:i18n            → lista lo que falta y termina con error si hay algo
 *   npm run test:i18n -- --json  → lo escribe en node_modules/.i18n.json, agrupado por sector
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { transform, translator } from '../src/i18n/html.mjs';
const load = async (dir) => Object.fromEntries(await Promise.all((await readdir(dir)).filter((f) => f.endsWith('.json')).map(async (f) => [f.slice(0, -5), JSON.parse(await readFile(join(dir, f), 'utf8'))])));
const words = await load('src/i18n/en');
const dictFor = (scope) => Object.assign({}, ...Object.values(words), words[scope]);
const client = await load('src/i18n/client');
const pages = (await readdir('dist', { recursive: true })).filter((f) => f.endsWith('.html') && !f.startsWith('en/')).sort();
const missing = {};
for (const f of pages) {
  const scope = f.includes('/') && ['arquitectura', 'restaurantes', 'inmobiliarias', 'tiendas', 'portfolio', 'marca-personal'].includes(f.split('/')[0]) ? f.split('/')[0] : 'showroom';
  transform(await readFile(join('dist', f), 'utf8'), { text: translator(dictFor(scope), (k) => { (missing[scope] ??= {})[k] ??= f; }) });
}
// Textos de JavaScript: t('…')
const walk = async (d) => (await readdir(d, { recursive: true })).filter((f) => /\.(ts|astro)$/.test(f)).map((f) => join(d, f));
for (const f of await walk('src')) {
  if (f.includes('i18n')) continue;
  const scope = f.match(/(arquitectura|restaurantes|inmobiliarias|tiendas|portfolio|marca-personal)/)?.[1] ?? (/showroom|pages\/(index|simul|compar|recom|config|serv|favor)/.test(f) && !f.includes('DemoDock') ? 'showroom' : 'comun');
  for (const [, s] of (await readFile(f, 'utf8')).matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)) {
    const has = (c) => client[c]?.[s] !== undefined; if (!has('comun') && !has(scope)) (missing[`js:${scope}`] ??= {})[s] = f;
  }
}
const n = Object.values(missing).reduce((a, m) => a + Object.keys(m).length, 0);
if (process.argv.includes('--json')) await writeFile('node_modules/.i18n.json', JSON.stringify(missing, null, 1));
if (n) { for (const [s, m] of Object.entries(missing)) { console.log(`\n${s}: ${Object.keys(m).length}`); if (!process.argv.includes('--json')) for (const [k, f] of Object.entries(m).slice(0, 40)) console.log(`  ${JSON.stringify(k)}  (${f})`); } console.error(`\nFaltan ${n} traducciones.`); process.exit(1); }
console.log(`${pages.length} páginas comprobadas: todo tiene traducción.`);
