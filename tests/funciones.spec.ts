import { test, expect, type Page } from '@playwright/test';
const demo = (n: string) => `arquitectura/${n}/`;
const herramienta = async (page: Page, selector: string) => {
  const mas = page.locator('[data-more]');
  if (await mas.isVisible() && (await mas.getAttribute('aria-expanded')) !== 'true') await mas.click();
  await page.locator(selector).click();
};

test('del catálogo a cada demostración y vuelta', async ({ page }) => {
  for (const n of ['Essential', 'Professional', 'Premium']) {
    await page.goto('./');
    await page.getByRole('link', { name: `Explorar ${n}` }).click();
    await expect(page).toHaveURL(new RegExp(`/${n.toLowerCase()}/$`));
    await expect(page.locator('.sr-levels [aria-current=page]')).toHaveText(n);
    await page.getByRole('link', { name: 'Volver al catálogo' }).click();
    await expect(page.locator('#niveles')).toHaveCount(1);
  }
});

test('cambio directo de nivel y recarga', async ({ page }) => {
  await page.goto(demo('essential'));
  await page.locator('.sr-levels').getByText('Premium').click();
  await expect(page).toHaveURL(/premium\/$/);
  await page.reload();
  await expect(page.locator('.sr-levels [aria-current=page]')).toHaveText('Premium');
});

test('simulador: ancho real, interacción, URL sincronizada y cierre', async ({ page }) => {
  await page.goto(demo('professional'));
  await herramienta(page, '[data-device=movil]');
  await expect(page).toHaveURL(/dispositivo=movil/);
  const marco = page.frameLocator('.sr-device iframe');
  await expect(marco.locator('.p-burger')).toBeVisible();
  await expect(marco.locator('.sr-bar')).toBeHidden();
  const ancho = await page.locator('.sr-device iframe').evaluate((f: HTMLIFrameElement) => f.contentWindow!.innerWidth);
  expect(ancho).toBe(390);
  const caja = (await page.locator('.sr-device').boundingBox())!;
  const vista = page.viewportSize()!;
  expect(caja.x).toBeGreaterThanOrEqual(0);
  expect(caja.x + caja.width).toBeLessThanOrEqual(vista.width);
  expect(caja.y + caja.height).toBeLessThanOrEqual(vista.height);
  await marco.locator('.p-burger').click();
  await marco.locator('.p-drawer').getByRole('link', { name: 'Proyectos' }).click();
  await expect(page).toHaveURL(/proyectos\/\?dispositivo=movil/);
  await page.reload();
  await expect(marco.locator('h1')).toContainText('Seis lugares');
  await page.locator('[data-rotate]').click();
  await expect(page.locator('[data-sim-label]')).toContainText('844 × 390');
  await herramienta(page, '[data-device=tablet]');
  await expect(page.locator('[data-sim-label]')).toContainText('Tablet');
  await page.locator('[data-sim-close]').click();
  await expect(page.locator('.sr-sim')).toBeHidden();
  await expect(page).toHaveURL(/proyectos\/$/);
});

test('modo presentación: persiste al navegar y se sale tocando o con Escape', async ({ page }) => {
  await page.goto(demo('professional'));
  await herramienta(page, '[data-present]');
  await expect(page.locator('.sr-bar')).toBeHidden();
  await page.goto(demo('professional') + 'estudio/');
  await expect(page.locator('.sr-bar')).toBeHidden();
  await page.locator('[data-exit]').click();
  await expect(page.locator('.sr-bar')).toBeVisible();
  await page.goto(demo('premium') + '?presentacion=1');
  await expect(page.locator('.sr-bar')).toBeHidden();
  await page.keyboard.press('Escape');
  await expect(page.locator('.sr-bar')).toBeVisible();
  await expect(page).not.toHaveURL(/presentacion/);
});

test('comparador: solo diferencias', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('tbody.shared')).toBeVisible();
  await page.getByRole('switch').check();
  await expect(page.locator('tbody.shared')).toBeHidden();
});

test('presupuesto: valida y abre WhatsApp o el correo con la solicitud redactada', async ({ page, context }) => {
  const posts: string[] = [];
  let wa = '';
  page.on('request', (r) => { if (r.method() === 'POST') posts.push(r.url()); });
  await context.route('https://wa.me/**', (r) => { wa = r.request().url(); return r.fulfill({ body: 'ok' }); });
  await page.goto('./');
  const porWhatsapp = page.getByRole('button', { name: 'Enviar por WhatsApp' });
  await porWhatsapp.click();
  await expect(page.locator('#q-nombre-error')).toHaveText('Escribe tu nombre.');
  await expect(page.locator('#q-nombre')).toBeFocused();
  await page.fill('#q-nombre', 'Ana <b>x</b>');
  await page.fill('#q-correo', 'mal');
  await page.fill('#q-mensaje', 'Una web & tienda para mi taller\nGracias');
  await porWhatsapp.click();
  await expect(page.locator('#q-correo-error')).toContainText('nombre@dominio.com');
  expect(wa).toBe('');
  await page.fill('#q-correo', '');
  await page.selectOption('#q-nivel', 'Premium');
  const popup = context.waitForEvent('page');
  await porWhatsapp.click();
  await popup;
  await expect.poll(() => wa).toMatch(/^https:\/\/wa\.me\/\d{11}\?text=/);
  const text = new URL(wa).searchParams.get('text')!;
  expect(text).toContain('Nivel de interés: Premium');
  expect(text).toContain('Una web & tienda para mi taller\nGracias');
  const out = page.locator('[data-quote-result]');
  await expect(out).toContainText('aún no se ha enviado');
  await expect(out.locator('pre')).toContainText('Ana <b>x</b>');
  await page.getByRole('button', { name: 'Enviar por correo' }).click();
  await expect(out).toContainText('Termina el envío en tu correo');
  const mail = new URL((await out.getByRole('link', { name: 'Abrir tu correo' }).getAttribute('href'))!);
  expect(mail.protocol).toBe('mailto:');
  expect(mail.pathname).toContain('@');
  expect(mail.searchParams.get('body')).toContain('Mensaje: Una web & tienda');
  expect(posts).toEqual([]);
});

test('Essential: galería, WhatsApp y formulario', async ({ page }) => {
  await page.goto(demo('essential'));
  await page.locator('.work').first().click();
  await expect(page.locator('#obra-casa-albariza')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#obra-casa-albariza')).toBeHidden();
  await page.locator('.wa').click();
  await expect(page.locator('#whatsapp')).toContainText('empresa ficticia');
  await page.locator('#whatsapp [data-close]').click();
  await page.fill('#nombre', 'Ana'); await page.fill('#correo', 'ana@example.com'); await page.fill('#mensaje', 'Una casa');
  await page.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(page.locator('[data-form-result]')).toContainText('Es una demostración');
});

test('Professional: menús, filtros y formulario que se adapta', async ({ page }) => {
  await page.goto(demo('professional'));
  if (await page.locator('[data-menu]').isVisible()) {
    await page.locator('[data-menu]').click();
    await expect(page.locator('#menu-servicios')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#menu-servicios')).toBeHidden();
  } else {
    await page.locator('.p-burger').click();
    await expect(page.locator('#menu-movil')).toBeVisible();
    await page.locator('#menu-movil [data-close]').click();
  }
  await page.goto(demo('professional') + 'proyectos/');
  await page.getByRole('button', { name: 'Comercial' }).click();
  await expect(page.locator('[data-list] article')).toHaveCount(2);
  await expect(page.locator('[data-count]')).toHaveText('2 proyectos');
  await page.reload();
  await expect(page.locator('[data-list] article')).toHaveCount(2);
  await page.goto(demo('professional') + 'contacto/?servicio=reforma');
  await expect(page.locator('[data-extra=reforma]')).toBeVisible();
  await expect(page.locator('[data-extra=obra-nueva]')).toBeHidden();
  await page.getByRole('button', { name: 'Pedir la primera visita' }).click();
  await expect(page.locator('#mensaje')).toBeFocused();
  await page.fill('#mensaje', 'Queremos abrir la cocina al salón'); await page.fill('#nombre', 'Ana'); await page.fill('#correo', 'ana@example.com'); await page.check('#acepto');
  await page.getByRole('button', { name: 'Pedir la primera visita' }).click();
  await expect(page.locator('[data-form-result]')).toBeVisible();
});

test('Premium: la portada avanza con el desplazamiento', async ({ page }) => {
  await page.goto(demo('premium'));
  await expect(page.locator('.day-line.on')).toContainText('Casas que saben');
  await page.locator('.day-ticks a').nth(3).click();
  await expect(page.locator('.day-line.on')).toContainText('farol');
  await expect(page.locator('[data-clock]')).toHaveText('22:00');
  await expect(page.locator('.day-pic').nth(3).locator('img')).toHaveJSProperty('complete', true);
});

test('Premium: maqueta solar y comparador', async ({ page }) => {
  await page.goto(demo('premium'));
  await page.locator('[data-sun]').scrollIntoViewIfNeeded();
  await expect(page.locator('.house')).toHaveClass(/ready/, { timeout: 20_000 });
  await page.locator('[data-hour-range]').fill('21.5');
  await expect(page.locator('[data-hour-out]')).toHaveText('21:30');
  await expect(page.locator('[data-hour-text]')).toContainText('Ya no hay sol');
  await page.locator('[data-open-house]').click();
  await expect(page.locator('[data-open-house]')).toHaveAttribute('aria-pressed', 'true');
  const cmp = page.locator('[data-compare]');
  await cmp.scrollIntoViewIfNeeded();
  await cmp.locator('input').focus();
  await page.keyboard.press('ArrowRight');
  await expect(cmp.locator('input')).toHaveValue('51');
  const c = (await cmp.boundingBox())!;
  await page.mouse.move(c.x + c.width / 2, c.y + c.height / 2); await page.mouse.down(); await page.mouse.move(c.x + c.width * 0.2, c.y + c.height / 2, { steps: 4 }); await page.mouse.up();
  expect(Number(await cmp.locator('input').inputValue())).toBeLessThan(25);
});

test('Premium: ficha de obra con detalles, materiales y visor', async ({ page }) => {
  await page.goto(demo('premium') + 'obras/atico-levante/');
  await page.locator('.spots-pic button').nth(1).click();
  await expect(page.locator('.spots-text')).toContainText('Tallado en un solo bloque');
  await page.locator('.mats button').nth(2).click();
  await expect(page.locator('.mats button').nth(2)).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-open=galeria]').click();
  await expect(page.locator('#galeria')).toBeVisible();
  await page.locator('#galeria [data-close]').click();
  await expect(page.locator('#galeria')).toBeHidden();
});

test('Premium: menú y configurador completo', async ({ page }) => {
  await page.goto(demo('premium'));
  await page.getByRole('button', { name: 'Menú', exact: true }).click();
  await page.locator('#v-menu').getByRole('link', { name: 'Diseña la tuya' }).click();
  await expect(page).toHaveURL(/encargo\/$/);
  await page.waitForTimeout(900); // el navegador no admite pulsaciones mientras dura la transición entre páginas
  await page.locator('[name=forma][value=patio]').check({ force: true });
  const sigue = page.locator('[data-forward]');
  await sigue.click();
  await page.locator('[name=muro][value=ladrillo]').check({ force: true });
  await sigue.click();
  await page.locator('[name=luz]').nth(3).check({ force: true });
  await expect(page.locator('[data-step-text]')).toHaveText('Paso 3 de 5');
  await sigue.click();
  await page.locator('[name=vida]').first().check({ force: true });
  await page.locator('[data-back]').click();
  await expect(page.locator('[data-step-text]')).toHaveText('Paso 3 de 5');
  await sigue.click(); await sigue.click(); await sigue.click();
  await expect(page.locator('#nombre-error')).toBeVisible();
  await page.fill('#nombre', 'Ana'); await page.fill('#correo', 'ana@example.com');
  await sigue.click();
  await expect(page.locator('[data-summary]')).toContainText('Alrededor de un patio');
  await expect(page.locator('[data-summary]')).toContainText('Ladrillo');
  await page.locator('[data-restart]').click();
  await expect(page.locator('[data-step-text]')).toHaveText('Paso 1 de 5');
});

test('funciona solo con teclado: saltar al contenido', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Prueba de teclado en escritorio');
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#contenido$/);
});
