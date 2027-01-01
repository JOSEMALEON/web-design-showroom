/**
 * Recursos del portfolio que salen de la propia web: pantallas de las seis miniaturas y currículum en PDF.
 * Uso: npm run build && npm run preview (en otra terminal) && node scripts/capture-portfolio.mjs [pantallas|cv]
 */
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const base = process.env.PREVIEW_URL || 'http://localhost:4321/web-design-showroom'; const what = process.argv[2];
await mkdir('public/portfolio', { recursive: true }); const browser = await chromium.launch();
/** Estado en el que queda mejor contada cada herramienta. */
const pose = {
  marea: (p) => p.locator('[data-t]').fill('560'), anden: (p, m) => m && p.locator('[data-train]').first().click(), telar: () => {}, compas: async (p) => { await p.locator('[data-c="2"]').nth(0).click(); },
  faro: async (p) => { await p.locator('[data-go]').click(); await p.waitForTimeout(3300); }, umbral: async (p, m) => { if (m) await p.locator('[value=escalera]').check(); },
};
if (what !== 'cv') await Promise.all(Object.keys(pose).map(async (id) => {
  for (const [view, w, h, scale] of [['pantalla', 1280, 800, 1.25], ['movil', 390, 800, 2]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
    await page.goto(`${base}/portfolio/premium/proyectos/${id}/`, { waitUntil: 'networkidle' });
    await page.evaluate(() => { const m = document.querySelector('[data-mini]'); document.body.replaceChildren(m); m.style.cssText = 'border-radius:0;box-shadow:none;margin:0;max-width:none;width:100vw;height:100vh;display:grid'; });
    await pose[id](page, view === 'movil'); await page.evaluate(() => document.activeElement?.blur()); await page.waitForTimeout(700);
    await sharp(await page.screenshot()).webp({ quality: 88 }).toFile(`src/assets/portfolio/${id}-${view}.webp`); await page.close();
  }
}));
if (what !== 'pantallas') for (const [lang, path] of [['es', ''], ['en', 'en/']]) {
  const page = await browser.newPage(); await page.goto(`${base}/${path}portfolio/premium/cv/`, { waitUntil: 'networkidle' }); await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: `public/portfolio/cv-daniel-vega-${lang}.pdf`, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true }); await page.close();
}
await browser.close();
