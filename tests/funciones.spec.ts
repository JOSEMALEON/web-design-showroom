import { test, expect, type Page } from '@playwright/test';
const demo = (n: string) => `arquitectura/${n}/`;
const abrir = (page: Page) => page.locator('[data-dock] summary').click();

const sectores = [['arquitectura', 'Valdecal', 'Arquitectura e interiorismo'], ['restaurantes', 'Brasa & Olivo', 'Restaurantes'], ['inmobiliarias', 'Áurea Properties', 'Inmobiliarias'], ['tiendas', 'NÓRDIK', 'Tiendas online']] as const;

for (const [id, empresa, sector] of sectores)
  test(`del catálogo a cada demostración y vuelta: ${empresa}`, async ({ page }) => {
    for (const n of ['Essential', 'Professional', 'Premium']) {
      await page.goto('./');
      await page.getByRole('tab', { name: sector }).click();
      await expect(page.locator('[data-panel]:visible')).toHaveCount(1);
      await page.getByRole('link', { name: `Abrir la web de ${empresa} ${n}` }).click();
      await expect(page).toHaveURL(new RegExp(`/${id}/${n.toLowerCase()}/$`));
      await expect(page.locator('.sr-panel')).toBeHidden();
      await page.waitForTimeout(900);
      await abrir(page);
      await expect(page.locator('.sr-levels [aria-current=page]')).toHaveText(n);
      await page.getByRole('link', { name: 'Volver al catálogo' }).click();
      await expect(page.locator('#sectores')).toHaveCount(1);
    }
  });

test('cambio directo de nivel, de sector y recarga', async ({ page }) => {
  await page.goto(demo('essential'));
  await abrir(page);
  await page.locator('.sr-levels').getByText('Premium').click();
  await expect(page).toHaveURL(/premium\/$/);
  await page.reload();
  await expect(page.locator('.sr-levels [aria-current=page]')).toHaveText('Premium');
  await abrir(page);
  await page.locator('[data-sector-go]').selectOption({ label: 'Restaurantes' });
  await expect(page).toHaveURL(/restaurantes\/premium\/$/);
});

test('botón flotante: se cierra tocando fuera y con Escape', async ({ page }) => {
  await page.goto(demo('professional'));
  const panel = page.locator('.sr-panel');
  await abrir(page);
  await expect(panel).toBeVisible();
  const caja = (await panel.boundingBox())!;
  expect(caja.y).toBeGreaterThanOrEqual(0);
  await page.mouse.click(page.viewportSize()!.width - 5, 300);
  await expect(panel).toBeHidden();
  await abrir(page);
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(page.locator('[data-dock] summary')).toBeFocused();
});

test('marca LWS: titular, metadatos, logotipo e iconos', async ({ page, request }) => {
  await page.goto('./');
  await expect(page).toHaveTitle('LWS — León Web Studio | Diseño y desarrollo web a medida');
  await expect(page.locator('h1')).toHaveText('Tu negocio merece una web a su altura.');
  await expect(page.getByRole('link', { name: 'LWS, León Web Studio, inicio' })).toBeVisible();
  const logo = (await page.locator('.top .logo').boundingBox())!;
  const boton = (await page.locator('.top .lang').boundingBox())!;
  expect(logo.x + logo.width).toBeLessThan(boton.x);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /brand\/og-image\.png$/);
  for (const f of ['og-image.png', 'favicon.svg', 'favicon-48.png', 'apple-touch-icon.png', 'logo-primary.svg', 'logo-horizontal.svg', 'logo-compact.svg', 'isotype.svg'])
    expect((await request.get(new URL(`brand/${f}`, page.url()).href)).status(), f).toBe(200);
});

test('tabla de niveles: solo diferencias', async ({ page }) => {
  await page.goto('./');
  const tabla = page.locator('#arquitectura');
  await expect(tabla.locator('tbody.shared')).toBeVisible();
  await tabla.getByRole('switch').check({ force: true });
  await expect(tabla.locator('tbody.shared')).toBeHidden();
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
  await page.locator('[data-more] summary').click();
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
