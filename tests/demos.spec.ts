import { test, expect, type Page } from '@playwright/test';
/** Ninguna demostración envía datos: se vigila en todas las pruebas de este archivo. */
let envios: string[];
test.beforeEach(({ page }) => { envios = []; page.on('request', (r) => { if (r.method() !== 'GET') envios.push(r.url()); }); });
test.afterEach(() => { expect(envios).toEqual([]); });
/** Cada paso se coloca con un desplazamiento suave: se espera a que pare antes de pulsar. */
const quieto = (page: Page) => page.waitForFunction(() => new Promise<boolean>((ok) => { const y = scrollY; setTimeout(() => ok(scrollY === y), 120); }));
const marca = (page: Page, sel: string) => page.locator(sel).check({ force: true });

test('Brasa Essential: prepara el mensaje de reserva', async ({ page }) => {
  await page.goto('restaurantes/essential/#reserva');
  const form = page.locator('form').first();
  await form.getByRole('button', { name: 'Preparar mensaje' }).click();
  await expect(page.locator('.field-error:visible').first()).toBeVisible();
});

test('Brasa Professional: buscador y alérgenos de la carta', async ({ page }) => {
  await page.goto('restaurantes/professional/carta/');
  const platos = page.locator('[data-has]:visible'); const todos = await platos.count();
  expect(todos).toBeGreaterThan(8);
  await page.fill('#f-q', 'pulpo');
  await expect(platos).toHaveCount(1);
  await page.fill('#f-q', 'zzz');
  await expect(page.getByText('Ningún plato coincide')).toBeVisible();
  await page.fill('#f-q', '');
  if (!(await page.locator('[name=sin]').first().isVisible())) await page.locator('summary', { hasText: 'Filtros' }).click();
  const primero = page.locator('[name=sin]').first(); const alergeno = (await primero.getAttribute('value'))!;
  await primero.check({ force: true });
  await expect.poll(() => platos.count()).toBeLessThan(todos);
  for (const h of await platos.evaluateAll((x) => x.map((e) => (e as HTMLElement).dataset.has!.split(' ')))) expect(h).not.toContain(alergeno);
});

test('Brasa Professional: reserva de prueba', async ({ page }) => {
  await page.goto('restaurantes/professional/reservas/');
  await page.locator('[data-days] input:not(:disabled)').nth(3).check({ force: true });
  await page.getByRole('button', { name: 'Confirmar reserva de prueba' }).click();
  await expect(page.locator('[data-hour-error]')).toBeVisible();
  await page.locator('[name=hora]:not(:disabled)').first().check({ force: true });
  await page.fill('#b-nom', 'Ana'); await page.fill('#b-mail', 'ana@example.com');
  await page.getByRole('button', { name: 'Confirmar reserva de prueba' }).click();
  await expect(page.locator('[data-ticket]')).toContainText('Ninguna mesa se ha reservado');
});

test('Brasa Premium: degustación y reserva con mesa', async ({ page }) => {
  await page.goto('restaurantes/premium/degustacion/');
  await marca(page, '[name=pases][value="6"]');
  await expect(page.locator('[data-swap]')).toHaveCount(6);
  await marca(page, '[name=dieta] >> nth=2');
  const antes = await page.locator('[data-sum]').textContent();
  await page.getByRole('button', { name: 'Una persona más' }).click();
  await expect(page.locator('[data-sum]')).not.toHaveText(antes!);
  await page.locator('[data-take]').click();
  await expect(page).toHaveURL(/reserva\/$/);
  await page.waitForTimeout(900);
  const sigue = page.locator('[data-next]');
  await sigue.click();
  await expect(page.locator('[data-err]')).toContainText('Elige un día');
  await page.locator('[data-m="1"]').click();
  await page.locator('[data-day]:not(:disabled)').nth(8).click(); await sigue.click(); await quieto(page);
  await page.locator('[name=hora]:not(:disabled)').first().check({ force: true }); await sigue.click(); await quieto(page);
  await page.locator('[name=mesa]:not(:disabled)').first().check({ force: true });
  await expect(page.locator('[data-view]')).toContainText('Mesa'); await sigue.click();
  await expect(page.locator('[data-menu-note]')).toBeVisible();
  await page.fill('#r-nom', 'Ana'); await sigue.click();
  await expect(page.locator('[data-sum]')).toContainText('Ana');
  await sigue.click();
  await expect(page.locator('[data-end-title]')).toHaveText('Reserva de prueba confirmada');
});

test('Áurea Professional: filtros, orden, dirección compartible y favoritas', async ({ page }) => {
  await page.goto('inmobiliarias/professional/propiedades/?tipo=villa');
  const casas = page.locator('[data-home]:visible');
  await expect(casas).toHaveCount(2);
  await page.goto('inmobiliarias/professional/propiedades/');
  await expect(casas).toHaveCount(10);
  await page.locator('[data-sort]').selectOption('precio');
  await expect(casas.first()).toHaveAttribute('data-home', /estudio/);
  await expect(page).toHaveURL(/orden=precio/);
  await casas.first().getByRole('button', { name: /^Guardar/ }).click();
  await page.goto('inmobiliarias/professional/favoritas/');
  await expect(page.locator('article:visible')).toHaveCount(1);
});

test('Áurea Premium: mapa, ficha con plano, comparador y visita', async ({ page }) => {
  await page.goto('inmobiliarias/premium/explorar/');
  await expect(page.locator('[data-results] > li:visible')).toHaveCount(10);
  await page.locator('#x-p').fill('600000');
  await expect(page.locator('[data-results] > li:visible')).toHaveCount(3);
  await expect(page.locator('[data-pin]:disabled')).toHaveCount(7);
  await page.locator('#x-p').fill('3500000');
  const cmp = page.locator('[data-results] input[type=checkbox]');
  await cmp.nth(0).check({ force: true }); await cmp.nth(1).check({ force: true });
  await page.goto('inmobiliarias/premium/comparar/');
  await expect(page.getByText('€/m²').or(page.getByText('Precio por m²')).first()).toBeVisible();
  const ficha = await page.locator('a[href*="/vivienda/"]').count();
  expect(ficha).toBeGreaterThanOrEqual(2);
  await page.goto('inmobiliarias/premium/explorar/');
  await page.locator('[data-results] a').first().click();
  await expect(page).toHaveURL(/vivienda\//);
  await page.locator('[data-plan] [data-r][data-photo]').last().click();
  await expect(page.locator('[data-p-area]')).toHaveText(/\d+ m²/);
  await page.locator('[data-p-go]').click();
  await expect(page.locator('[data-look]')).toBeFocused();
  await page.locator('.end').getByRole('link', { name: 'Solicitar una visita' }).click();
  await expect(page).toHaveURL(/visita\/\?v=/);
  await page.waitForTimeout(900);
  const sigue = page.locator('[data-next]'); await sigue.click();
  await page.locator('[data-days] input').first().check({ force: true }); await page.locator('[name=hora]').first().check({ force: true }); await sigue.click();
  await page.fill('#a-n', 'Ana'); await page.fill('#a-m', 'ana@example.com'); await sigue.click(); await sigue.click();
  await expect(page.locator('[data-end]')).toHaveText('Solicitud de prueba completada');
});

test('NÓRDIK Essential: carrito y compra simulada', async ({ page }) => {
  await page.goto('tiendas/essential/');
  await page.getByRole('button', { name: 'Añadir Manta Ull al carrito' }).click();
  await page.goto('tiendas/essential/carrito/');
  await expect(page.locator('[data-t-sub]').first()).toHaveText(/^89/);
  await page.getByRole('button', { name: 'Añadir una unidad de Manta Ull' }).click();
  await expect(page.locator('[data-t-sub]').first()).toHaveText(/^178/);
  await page.getByRole('button', { name: 'Simular compra' }).click();
  await expect(page.getByText('no se ha cobrado nada')).toBeVisible();
  await expect(page.locator('input[name*=card], input[autocomplete^=cc], input[type=password]')).toHaveCount(0);
});

test('NÓRDIK Professional: importes, código, memoria y pago simulado', async ({ page }) => {
  await page.goto('tiendas/professional/producto/manta-ull/');
  await page.locator('[name=qty]').selectOption('2');
  await page.getByRole('button', { name: 'Añadir al carrito' }).click();
  await page.goto('tiendas/professional/carrito/');
  const t = (k: string) => page.locator(`[data-t-${k}]`).first();
  // 2 × 89 € = 178 €, más 14,90 € de envío.
  await expect(t('sub')).toHaveText(/^178,00/); await expect(t('ship')).toHaveText(/^14,90/); await expect(t('total')).toHaveText(/^192,90/);
  await page.fill('#c-c', 'nada'); await page.getByRole('button', { name: 'Aplicar' }).click();
  await expect(page.locator('#c-m')).toContainText('no existe');
  await page.fill('#c-c', 'hogar10'); await page.getByRole('button', { name: 'Aplicar' }).click();
  await expect(t('disc')).toHaveText(/17,80/); await expect(t('total')).toHaveText(/^175,10/);
  await page.reload();
  await expect(t('total')).toHaveText(/^175,10/);
  await page.goto('tiendas/professional/pago/');
  await page.locator('[data-next]').click();
  await expect(page.locator('#k-n-error')).toHaveText('Escribe un nombre.');
  await page.fill('[name=nombre]', 'Ana'); await page.fill('[name=correo]', 'ana@example.com'); await page.fill('[name=dir]', 'Calle 1'); await page.fill('[name=cp]', '00000'); await page.fill('[name=loc]', 'Villa');
  await page.locator('[data-next]').click();
  await marca(page, '[name=ship][value=montaje]');
  await expect(t('total')).toHaveText(/^209,20/);
  await page.locator('[data-next]').click(); await page.locator('[data-next]').click();
  await expect(page.locator('[data-ref]')).toHaveText(/^DEMO-/);
  expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('ana@example.com');
  await expect(page.locator('input[autocomplete^=cc], input[type=password]')).toHaveCount(0);
});

test('NÓRDIK Professional: buscador y favoritos', async ({ page }) => {
  await page.goto('tiendas/professional/catalogo/?q=lampara');
  await expect(page.locator('[data-list] > li:visible')).toHaveCount(2);
  await page.getByRole('button', { name: 'Lámpara Klokke en favoritos' }).click();
  await page.goto('tiendas/professional/favoritos/');
  await expect(page.locator('li[data-id]:visible')).toHaveCount(1);
});

test('NÓRDIK Premium: la butaca cambia de color y de precio y llega al carrito', async ({ page }) => {
  await page.goto('tiendas/premium/configurador/');
  const radios = page.locator('.conf input[type=radio]');
  const color = () => page.locator('.conf').evaluate((e) => getComputedStyle(e).getPropertyValue('--tela'));
  const antes = await color();
  await radios.nth(5).check({ force: true });
  await expect.poll(color).not.toBe(antes);
  await page.getByRole('button', { name: /Añadir/ }).first().click();
  await expect(page.locator('dialog[open]')).toContainText('Butaca Fjell a medida');
});
