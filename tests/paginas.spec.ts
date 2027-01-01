import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { rutas, clave } from './rutas';

for (const ruta of rutas) {
  test(`carga sin errores ni desbordes: /${ruta}`, async ({ page }) => {
    const errores: string[] = [];
    page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
    page.on('pageerror', (e) => errores.push(e.message));
    page.on('response', (r) => { if (r.status() >= 400) errores.push(`${r.status()} ${r.url()}`); });
    await page.goto(ruta || './', { waitUntil: 'load' });
    await expect(page.locator('h1:visible')).toHaveCount(1);
    expect(await page.title()).not.toBe('');
    expect(await page.content()).not.toMatch(/tr[ií]ptico/i);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', /.{40,}/);
    // Las páginas que no se indexan (favoritas, 404) no llevan dirección canónica.
    if (!(await page.locator('meta[name=robots][content*=noindex]').count())) await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', new RegExp(`${ruta}$`));
    // Recorre la página para que se carguen las imágenes diferidas.
    const alto = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < alto; y += 700) { await page.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(40); }
    const desborde = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(desborde).toBeLessThanOrEqual(0);
    // Al final de la página ya no se puede desplazar: el botón flotante no debe tapar texto ni enlaces.
    const tapado = await page.evaluate(() => {
      const dock = document.querySelector('[data-dock] summary');
      if (!dock) return [];
      scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      const d = dock.getBoundingClientRect();
      const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const out: string[] = [];
      while (texts.nextNode()) {
        const n = texts.currentNode;
        if (!n.textContent!.trim() || n.parentElement!.closest('[data-dock], .skip-link') || !n.parentElement!.checkVisibility({ visibilityProperty: true })) continue;
        const range = document.createRange(); range.selectNode(n);
        for (const r of range.getClientRects()) if (r.left < d.right && r.right > d.left && r.top < d.bottom && r.bottom > d.top) { out.push(n.textContent!.trim().slice(0, 40)); break; }
      }
      return out;
    });
    expect(tapado).toEqual([]);
    expect(errores).toEqual([]);
  });
}

for (const ruta of clave) {
  test(`accesibilidad axe WCAG 2.2 AA: /${ruta}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(ruta || './', { waitUntil: 'load' });
    await page.waitForTimeout(600);
    const axe = new AxeBuilder({ page }).exclude('iframe'); // cada demostración se audita en su propia página
    const { violations } = await axe.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.failureSummary?.slice(0, 200)}`).join(' | ')}`)).toEqual([]);
  });
}
