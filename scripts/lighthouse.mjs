/**
 * Auditoría Lighthouse. Uso: npm run lighthouse  (con «npm run preview» en marcha)
 *   TEST_URL=https://…/ npm run lighthouse   audita la web publicada.
 */
import lighthouse, { desktopConfig } from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdirSync, writeFileSync } from 'node:fs';
const base = process.env.TEST_URL || 'http://localhost:4321/web-design-showroom/';
const paths = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const targets = paths.length ? paths : ['', 'recomendador/', 'configurador/', 'comparar/', 'simulador/', 'en/',
  ...['arquitectura', 'restaurantes', 'inmobiliarias', 'tiendas', 'portfolio', 'marca-personal'].flatMap((x) => ['essential', 'professional', 'premium'].map((n) => `${x}/${n}/`)),
  'arquitectura/premium/encargo/', 'restaurantes/professional/carta/', 'inmobiliarias/premium/explorar/', 'tiendas/premium/configurador/', 'portfolio/premium/proyectos/marea/', 'portfolio/professional/proyectos/telar/', 'portfolio/professional/trayectoria/'];
const modes = process.argv.includes('--movil') ? ['movil'] : process.argv.includes('--escritorio') ? ['escritorio'] : ['movil', 'escritorio'];
const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless=new', '--no-sandbox'] });
mkdirSync('reports', { recursive: true });
const rows = [];
for (const mode of modes) for (const path of targets) {
  const r = await lighthouse(base + path, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, mode === 'escritorio' ? desktopConfig : undefined);
  const { categories: c, audits: a } = r.lhr;
  const row = { página: path || '(showroom)', modo: mode, rend: Math.round(c.performance.score * 100), acc: Math.round(c.accessibility.score * 100), bp: Math.round(c['best-practices'].score * 100), seo: Math.round(c.seo.score * 100), LCP: a['largest-contentful-paint'].displayValue, CLS: a['cumulative-layout-shift'].displayValue, TBT: a['total-blocking-time'].displayValue };
  rows.push(row);
  const fails = Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative').map((x) => x.id);
  console.log(JSON.stringify(row), fails.join(' '));
}
writeFileSync('reports/lighthouse.json', JSON.stringify(rows, null, 2));
chrome.kill();
