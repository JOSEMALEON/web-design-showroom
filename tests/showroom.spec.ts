import { test, expect, type Page } from '@playwright/test';
const abrir = (page: Page) => page.locator('[data-dock] summary').click();

test('simulador: carga la web real, cambia de pantalla, gira y no repite los controles', async ({ page }) => {
  await page.goto('simulador/?demo=tiendas/premium&pantalla=movil');
  const web = page.frameLocator('[data-frame] iframe');
  await expect(web.locator('h1')).toBeVisible();
  await expect(web.locator('[data-dock]')).toHaveCount(0);
  const ancho = () => page.locator('[data-frame] iframe').evaluate((f: HTMLIFrameElement) => f.contentWindow!.innerWidth);
  expect(await ancho()).toBe(390);
  await page.locator('[data-dev=tablet]').click();
  await expect.poll(ancho).toBe(768);
  await page.getByRole('button', { name: 'Girar' }).click();
  await expect.poll(ancho).toBe(1024);
  await page.locator('[data-dev=ordenador]').click();
  await expect.poll(ancho).toBe(1440);
  await page.locator('[data-demo]').selectOption('restaurantes/professional');
  await expect(web.getByText('Brasa & Olivo').first()).toBeAttached();
  await page.reload();
  await expect(page.locator('[data-demo]')).toHaveValue('restaurantes/professional');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test('comparador: dos webs, cambio de sector y solo una cargada en móvil', async ({ page }) => {
  await page.goto('comparar/?sector=inmobiliarias&a=essential&b=professional');
  const estrecha = page.viewportSize()!.width <= 896;
  const cargadas = page.locator('[data-side] iframe[src*="/inmobiliarias/"]');
  await expect(cargadas).toHaveCount(estrecha ? 1 : 2);
  if (estrecha) {
    await page.locator('[data-tab=b]').click();
    await expect(page.locator('[data-side=b] iframe')).toBeVisible();
    await expect(cargadas).toHaveCount(1);
  }
  await page.locator('[data-s]').selectOption('tiendas');
  await expect(page).toHaveURL(/sector=tiendas&a=essential&b=professional/);
  await expect(page.locator('[data-table]:visible')).toHaveAttribute('data-table', 'tiendas');
  await expect(page.locator('[data-table]:visible')).toContainText('Carrito');
});

/** Responde todo el cuestionario con la opción n de cada pregunta. */
async function responder(page: Page, opcion: 'first' | 'last') {
  for (let paso = 0; paso < 4; paso++) {
    const qs = page.locator('[data-step]:visible [data-q]');
    for (let i = 0; i < await qs.count(); i++) await qs.nth(i).locator('label')[opcion]().click();
    await page.locator('[data-next]').click();
  }
}
test('recomendador: pide lo que falta, explica el resultado y pasa al configurador y al presupuesto', async ({ page }) => {
  await page.goto('recomendador/');
  await page.locator('[data-next]').click();
  await expect(page.locator('[data-err]')).toContainText('Falta una respuesta');
  await responder(page, 'first');
  const res = page.locator('[data-result]');
  await expect(res.locator('[data-lv]:visible h2')).toHaveText('Essential');
  await expect(res.getByRole('link', { name: 'Explorar Valdecal Essential' })).toBeVisible();
  await expect(res).not.toContainText('€');
  await res.getByRole('button', { name: 'Cambiar respuestas' }).click();
  await responder(page, 'last');
  await expect(res.locator('[data-lv]:visible h2')).toHaveText('Premium');
  expect(await res.locator('[data-why] li').count()).toBeGreaterThan(3);
  await res.getByRole('link', { name: 'Seguir en el configurador' }).click();
  await expect(page.locator('[name=level][value=premium]')).toBeChecked();
  await page.getByRole('link', { name: 'Continuar con el presupuesto' }).click();
  await expect(page.locator('[data-from-text]')).toContainText('Premium');
  await expect(page.locator('#q-nivel')).toHaveValue('Premium');
});

test('configurador: resumen en vivo, memoria sin datos personales y reinicio', async ({ page }) => {
  await page.goto('configurador/');
  const marcar = (n: string, v: string) => page.locator(`[name=${n}][value=${v}]`).check({ force: true });
  await marcar('sector', 'tiendas'); await marcar('level', 'professional'); await marcar('nuevo', 'no'); await marcar('features', 'ecommerce');
  await expect(page.locator('[name=features][value=portfolio]')).toBeHidden();
  await page.fill('#c-n', 'Zapatería secreta'); await page.fill('#c-w', 'www.zapateria.example');
  const resumen = page.locator('[data-sum]');
  await expect(resumen).toContainText('Professional'); await expect(resumen).toContainText('Zapatería secreta'); await expect(resumen).not.toContainText('€');
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toMatch(/apater/i);
  await page.reload();
  await expect(page.locator('[name=level][value=professional]')).toBeChecked();
  await page.getByRole('button', { name: 'Empezar de nuevo' }).click();
  await expect(page.locator('[name=level]:checked')).toHaveCount(0);
});

test('favoritas: se guardan en la demo, aparecen en la lista, se comparan y se vacían', async ({ page }) => {
  for (const n of ['essential', 'premium']) {
    await page.goto(`restaurantes/${n}/`); await abrir(page); await page.locator('[data-fav]').click();
    await expect(page.locator('[data-toast]')).toHaveText('Guardada en tus favoritas');
  }
  await page.goto('favoritos/');
  await expect(page.locator('[data-favp] li:visible')).toHaveCount(2);
  await page.getByRole('link', { name: 'Comparar estas dos' }).click();
  await expect(page).toHaveURL(/comparar\/\?sector=restaurantes&a=essential&b=premium/);
  await page.goto('favoritos/');
  await page.getByRole('button', { name: 'Quitar todas' }).click();
  await expect(page.locator('[data-favp] li:visible')).toHaveCount(0);
  await expect(page.getByText('Todavía no has guardado ninguna')).toBeVisible();
});

test('presentación: limpia la pantalla, sigue al navegar y siempre se puede salir', async ({ page }) => {
  await page.goto('inmobiliarias/professional/');
  await abrir(page);
  await page.getByRole('button', { name: 'Modo presentación' }).click();
  await expect(page.locator('[data-dock]')).toBeHidden();
  await page.goto('inmobiliarias/professional/propiedades/');
  await expect(page.locator('[data-dock]')).toBeHidden();
  const salir = page.getByRole('button', { name: /Salir de la presentación/ });
  await expect(salir).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('[data-dock]')).toBeVisible();
  await abrir(page); await page.getByRole('button', { name: 'Modo presentación' }).click();
  await salir.click();
  await expect(page.locator('[data-dock]')).toBeVisible();
});

test('presupuesto: llega con la demostración de origen', async ({ page }) => {
  await page.goto('tiendas/premium/');
  await abrir(page);
  await page.getByRole('link', { name: 'Quiero una web así' }).click();
  await expect(page.locator('[data-from-text]')).toHaveText('Tiendas online, Premium');
  await page.getByRole('button', { name: 'Quitar', exact: true }).click();
  await expect(page.locator('[data-from]')).toBeHidden();
  await page.goto('servicios/');
  await page.getByRole('link', { name: 'Añadir a mi proyecto: Comercio electrónico' }).click();
  await expect(page.locator('[name=features][value=ecommerce]')).toBeChecked();
});

test('inglés: se mantiene al navegar, conserva los importes y vuelve al español', async ({ page }) => {
  await page.goto('tiendas/premium/configurador/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await page.locator('a[hreflang=en]:visible').first().click();
  await expect(page).toHaveURL(/\/en\/tiendas\/premium\/configurador\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByText('€689').first()).toBeVisible();
  await page.goto('en/');
  await expect(page.locator('h1')).toHaveText('Your business deserves a website that measures up.');
  await expect(page.locator('link[rel=alternate][hreflang=es]')).toHaveAttribute('href', /web-design-showroom\/$/);
  await page.getByRole('link', { name: 'Open the website of Valdecal Professional' }).click();
  await expect(page).toHaveURL(/\/en\/arquitectura\/professional\/$/);
});

test('inglés: la solicitud se valida y se redacta en inglés', async ({ page, context }) => {
  let wa = '';
  await context.route('https://wa.me/**', (r) => { wa = r.request().url(); return r.fulfill({ body: 'ok' }); });
  await page.goto('en/?sector=restaurantes&nivel=premium#presupuesto');
  const enviar = page.getByRole('button', { name: 'Send by WhatsApp' });
  await enviar.click();
  await expect(page.locator('#q-nombre-error')).toHaveText('Enter your name.');
  await page.fill('#q-nombre', 'Ann'); await page.fill('#q-mensaje', 'A website for my restaurant');
  const popup = context.waitForEvent('page'); await enviar.click(); await popup;
  await expect.poll(() => wa).not.toBe('');
  const text = new URL(wa).searchParams.get('text')!;
  expect(text).toContain('Sector: Restaurants'); expect(text).not.toMatch(/Nombre|Restaurantes|Mensaje/);
});

test('analítica: desactivada, no sale ninguna petición y los eventos no llevan datos personales', async ({ page }) => {
  const fuera: string[] = []; const origen = new URL(test.info().project.use.baseURL!).origin;
  page.on('request', (r) => { if (!r.url().startsWith(origen) && /^http/.test(r.url())) fuera.push(r.url()); });
  await page.addInitScript(() => { (window as never as { ev: unknown[] }).ev = []; addEventListener('lws:track', (e) => (window as never as { ev: unknown[] }).ev.push((e as CustomEvent).detail)); });
  await page.goto('configurador/');
  await page.fill('#c-n', 'ana@example.com');
  await page.locator('[name=sector][value=tiendas]').check({ force: true }); await page.locator('[name=level][value=premium]').check({ force: true });
  await page.goto('tiendas/essential/');
  await expect.poll(() => page.evaluate(() => JSON.stringify((window as never as { ev: unknown[] }).ev))).toContain('"demo_open"');
  expect(await page.evaluate(() => JSON.stringify((window as never as { ev: unknown[] }).ev))).not.toContain('@');
  expect(fuera).toEqual([]);
});
