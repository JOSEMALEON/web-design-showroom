/**
 * Captura las demostraciones para el catálogo y las imágenes de Open Graph.
 * Uso: npm run build && npm run preview (en otra terminal) && npm run previews
 */
import { chromium } from '@playwright/test';
import sharp from "sharp";
import { mkdir } from 'node:fs/promises';

const base = process.env.PREVIEW_URL || 'http://localhost:4321/web-design-showroom';
const sectors = process.argv.slice(2);
if (!sectors.length) { console.error('Indica uno o varios sectores: npm run previews -- restaurantes tiendas'); process.exit(1); }
const views = {
  hoja: { width: 900, height: 1160, scale: 1 },
  escritorio: { width: 1440, height: 900, scale: 1 },
  movil: { width: 390, height: 800, scale: 2 },
  og: { width: 1200, height: 630, scale: 1 },
};
await mkdir('src/assets/previews', { recursive: true });
await mkdir('public/og', { recursive: true });
const browser = await chromium.launch();
const shoot = async (path, view, out) => {
  const v = views[view];
  const page = await browser.newPage({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.scale });
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.querySelectorAll('.sr-dock, .sr-exit, .sr-toast').forEach((e) => e.remove()));
  await page.waitForTimeout(1800);
  const png = await page.screenshot();
  await page.close();
  if (out.endsWith('.jpg')) await sharp(png).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  else await sharp(png).webp({ quality: 88 }).toFile(out);
  console.log(out);
};
/** Categorías con una sola demostración. */
const single = ['portfolio', 'marca-personal'];
for (const sector of sectors) for (const level of single.includes(sector) ? ['premium'] : ['essential', 'professional', 'premium']) {
  await Promise.all(['hoja', 'escritorio', 'movil'].map((v) => shoot(`/${sector}/${level}/`, v, `src/assets/previews/${sector}-${level}-${v}.webp`)));
  await shoot(`/${sector}/${level}/`, 'og', `public/og/${sector}-${level}.jpg`);
}
await browser.close();
