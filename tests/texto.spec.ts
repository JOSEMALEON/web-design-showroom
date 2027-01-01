import { expect, test, type Page } from '@playwright/test';
import { textos as paginas } from './rutas';

/** Palabras de un titular partidas entre dos líneas y texto tapado o pisado a medias por una fotografía. */
const revisa = (page: Page, zona = 'main') => page.evaluate(async (zona) => {
  const mal = new Set<string>(); const visible = (e: Element) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !e.closest('.sr-only, .sr-dock');
  const carril = (e: Element | null): boolean => !!e && e !== document.body && (/(auto|scroll)/.test(getComputedStyle(e).overflowX) && e.scrollWidth > e.clientWidth + 4 || carril(e.parentElement));
  const hojas = (raiz: Element) => { const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); const r: Text[] = []; while (w.nextNode()) if (w.currentNode.textContent!.trim()) r.push(w.currentNode as Text); return r; };
  const s = document.createElement('style'); s.textContent = '*,*::before,*::after{pointer-events:auto!important;scroll-behavior:auto!important}'; document.head.append(s);
  for (const h of document.querySelectorAll('h1, h2, h3')) if (visible(h)) for (const n of hojas(h)) for (const m of n.data.matchAll(/[\p{L}\d]+/gu)) {
    const r = new Range(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length); const ys = [...r.getClientRects()].map((x) => Math.round(x.top)); if (Math.max(...ys) - Math.min(...ys) > 8) mal.add(`partida: ${m[0]}`);
  }
  const textos = hojas(document.querySelector(zona) ?? document.body).filter((n) => visible(n.parentElement!) && !carril(n.parentElement));
  const caja = (document.querySelector(zona) ?? document.body).getBoundingClientRect(); const desde = Math.max(0, caja.top + scrollY - 100), hasta = caja.bottom + scrollY;
  for (let y = desde; y < hasta; y += innerHeight * .8) {
    scrollTo(0, y); await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
    for (const n of textos) {
      const r = new Range(); r.selectNodeContents(n); const p = n.parentElement!;
      for (const c of r.getClientRects()) {
        if (c.width < 8 || c.top < 90 || c.bottom > innerHeight - 60) continue;
        const capas = [.02, .25, .5, .75, .98].map((k) => { const x = c.left + c.width * k; if (x < 1 || x > innerWidth - 1) return null; const e = document.elementsFromPoint(x, c.top + c.height / 2); const i = e.findIndex((q) => q === p || p.contains(q)); const fondo = e.findIndex((q, j) => j > i && /\d/.test(getComputedStyle(q).backgroundColor) && !/, 0\)$/.test(getComputedStyle(q).backgroundColor)); const f = e.findIndex((q) => q.tagName === 'IMG' && visible(q) && getComputedStyle(q).maskImage === 'none'); return { tapa: i < 0 || (f >= 0 && f < i), foto: f > i && (fondo < 0 || f < fondo) }; }).filter((q) => q !== null);
        const que = n.data.trim().slice(0, 40);
        if (capas.some((q) => q.tapa && !p.closest('header')) && capas.some((q) => !q.tapa)) mal.add(`tapado: ${que}`);
        if (capas.some((q) => q.foto) && capas.some((q) => !q.foto)) mal.add(`a medias sobre una foto: ${que}`);
      }
    }
  }
  s.remove(); return [...mal];
}, zona);

for (const ruta of paginas) for (const ancho of [390, 820, 1024, 1180, 1366, 1920])
  test(`texto entero y despejado a ${ancho}: ${ruta || '/'}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'escritorio', 'Recorre todos los anchos en un solo navegador');
    await page.setViewportSize({ width: ancho, height: 900 }); await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(ruta.replace(/^\//, '')); await page.evaluate(() => document.fonts.ready);
    expect(await revisa(page)).toEqual([]);
  });

for (const ancho of [390, 820, 1180, 1366]) for (const idioma of ['', 'en/'])
  test(`Brasa Premium: ningún plato tapa el texto al girar, a ${ancho}${idioma && ', inglés'}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'escritorio');
    await page.setViewportSize({ width: ancho, height: 900 }); await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto(`${idioma}restaurantes/premium/`);
    for (let i = 0; i < 9; i++) { await page.locator('[data-to]').nth(i).click(); await page.waitForTimeout(1300); expect(await revisa(page, '[data-wheel]')).toEqual([]); }
  });
