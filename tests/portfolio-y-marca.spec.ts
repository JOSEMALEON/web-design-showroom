import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
/** Daniel Vega y Elena Martín. Ninguna de las dos webs envía datos: se vigila en todas las pruebas. */
let envios: string[], errores: string[];
test.beforeEach(({ page }) => { envios = []; errores = []; page.on('request', (r) => { if (r.method() !== 'GET') envios.push(r.url()); }); page.on('pageerror', (e) => errores.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); }); });
test.afterEach(() => { expect(envios).toEqual([]); expect(errores).toEqual([]); });
const P = 'portfolio/premium/', PE = 'portfolio/essential/', PP = 'portfolio/professional/', M = 'marca-personal/professional/', ME = 'marca-personal/essential/', MP = 'marca-personal/premium/'; const proyectos = ['marea', 'anden', 'telar', 'compas', 'faro', 'umbral'];
const desborde = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

for (const ruta of [P, `${P}proyectos/marea/`, `${P}proyectos/telar/`, `${P}proyectos/umbral/`, `${P}cv/`, PE, PP, `${PP}proyectos/`, `${PP}proyectos/compas/`, `${PP}trayectoria/`, `${PP}contacto/`, M, ME, MP, ...[P, PE, PP, `${PP}trayectoria/`, M, ME, MP].map((r) => `en/${r}`)])
  test(`sin desbordes de 320 a 1920: ${ruta}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'escritorio', 'Recorre todos los anchos en un solo navegador');
    await page.goto(ruta); for (const w of [320, 375, 768, 1024, 1440, 1920]) { await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(150); expect(await desborde(page), `a ${w}`).toBeLessThanOrEqual(0); }
  });

test('Daniel: filtros por tipo y tecnología, sin resultados y reinicio', async ({ page }) => {
  await page.goto(P); const fichas = page.locator('[data-works] > li:visible'); await expect(fichas).toHaveCount(6);
  await page.getByRole('radio', { name: 'Herramientas' }).click(); await expect(fichas).toHaveCount(2); await expect(page).toHaveURL(/tipo=2/);
  await page.locator('[name=tec]').selectOption('Go'); await expect(fichas).toHaveCount(1); await expect(page.locator('[data-count]')).toHaveText('1 proyecto');
  await page.locator('[name=tec]').selectOption('Svelte'); await expect(fichas).toHaveCount(0); await page.getByRole('button', { name: 'Ver todos' }).click(); await expect(fichas).toHaveCount(6);
  await page.goto(`${P}?tec=Canvas`); await expect(fichas).toHaveCount(1); await expect(fichas).toContainText('Telar');
});

test('Daniel: modo claro y oscuro se recuerda entre páginas', async ({ page }) => {
  await page.goto(P); const html = page.locator('html'); await expect(html).toHaveAttribute('data-theme', 'oscuro');
  await page.getByRole('button', { name: 'Modo claro' }).click(); await expect(html).toHaveAttribute('data-theme', 'claro');
  await page.goto(`${P}proyectos/faro/`); await expect(html).toHaveAttribute('data-theme', 'claro'); await expect(page.getByRole('button', { name: 'Modo claro' })).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#dcebed');
});

for (const ruta of [P, `${P}proyectos/anden/`, `${P}cv/`]) test(`Daniel en modo claro cumple WCAG 2.2 AA: ${ruta}`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.addInitScript(() => localStorage.setItem('dv-tema', 'claro')); await page.goto(ruta); await expect(page.locator('html')).toHaveAttribute('data-theme', 'claro');
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
});

for (const [idioma, pre] of [['es', ''], ['en', 'en/']] as const) test(`Daniel: currículum en PDF, ${idioma}`, async ({ page }) => {
  await page.goto(`${pre}${P}`); const enlace = page.locator('.go a[download]'); await expect(enlace).toHaveAttribute('href', new RegExp(`cv-daniel-vega-${idioma}\\.pdf$`));
  const [baja] = await Promise.all([page.waitForEvent('download'), enlace.click()]); expect(baja.suggestedFilename()).toBe(`cv-daniel-vega-${idioma}.pdf`);
  const r = await page.request.get(new URL((await enlace.getAttribute('href'))!, page.url()).href); expect((await r.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('Daniel: recorrido, habilidades y contacto', async ({ page, context }) => {
  await page.goto(P); const etapas = page.locator('.line details'); await etapas.nth(2).locator('summary').click(); await expect(etapas.nth(2)).toHaveAttribute('open', ''); await expect(page.locator('.line details[open]')).toHaveCount(1);
  await page.locator('[data-skill=Canvas]').click(); await expect(page.locator('[data-use]:visible')).toContainText('Telar');
  await page.getByRole('button', { name: 'Enviar mensaje de prueba' }).click(); await expect(page.locator('.field-error:visible')).toHaveCount(3); await expect(page.locator('#f-n')).toBeFocused();
  await page.fill('#f-n', 'Ana'); await page.fill('#f-e', 'ana'); await page.fill('#f-m', 'Un horario que no se entiende'); await page.getByRole('button', { name: 'Enviar mensaje de prueba' }).click(); await expect(page.locator('.field-error:visible')).toContainText('formato');
  await page.fill('#f-e', 'ana@example.com'); await page.getByRole('button', { name: 'Enviar mensaje de prueba' }).click(); await expect(page.locator('[data-form-result]')).toContainText('no han salido de este navegador');
  await page.getByRole('button', { name: 'GitHub' }).click(); await expect(page.locator('.note')).toContainText('personaje ficticio');
  if (test.info().project.use.browserName !== 'webkit') { await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {}); } await page.getByRole('button', { name: 'Copiar correo' }).click(); await expect(page.locator('.note')).toContainText('daniel@danielvega.example');
});

test('Daniel: cada proyecto tiene ficha, galería y siguiente', async ({ page }) => {
  for (const id of proyectos) { await page.goto(`${P}proyectos/${id}/`); await expect(page.locator('[data-mini] > *').first()).toBeVisible(); await expect(page.locator('[data-gal] button')).toHaveCount(2); await expect(page.locator('.w-next a')).toHaveAttribute('href', /proyectos\//); }
  await page.locator('[data-gal] button').first().click(); await expect(page.locator('[data-zoom-dlg]')).toBeVisible(); await page.getByRole('button', { name: 'Siguiente', exact: true }).click(); await expect(page.locator('[data-pos]')).toHaveText('2 / 2'); await page.keyboard.press('Escape'); await expect(page.locator('[data-zoom-dlg]')).toBeHidden();
});

test('miniaturas: Marea, Andén y Umbral responden', async ({ page }) => {
  await page.goto(`${P}proyectos/marea/`); await page.locator('[data-draft]').selectOption('0.8'); await page.locator('[data-t]').fill('400'); await expect(page.locator('[data-say]')).toHaveText('Puedes salir'); await page.locator('[data-t]').fill('760'); await expect(page.locator('[data-say]')).toHaveText('Espera'); await expect(page.locator('[data-until]')).toContainText('Flotará');
  await page.goto(`${P}proyectos/anden/`); await page.locator('[data-train]').nth(1).click(); await expect(page.locator('[data-o-track]')).toHaveText('1'); await page.getByRole('button', { name: 'Aviso escrito' }).click(); await expect(page.locator('[data-aviso]')).toContainText('Costa Norte sale de la vía 1 en 14 minutos'); await page.getByRole('button', { name: 'Volver a todos los trenes' }).click(); await expect(page.locator('[data-train]').nth(1)).toBeFocused();
  await page.goto(`${P}proyectos/umbral/`); const min = page.locator('[data-umbral] [data-big]'), sub = page.locator('[data-umbral] [data-sub]'); await expect(min).toHaveText('7 minutos'); await page.getByLabel('Escaleras').check(); await expect(sub).toContainText('Sin escalones'); await page.getByLabel('Cuesta').check(); await page.getByLabel('Adoquín').check(); await expect(min).toHaveText('16 minutos');
});

test('miniaturas: Telar, Compás y Faro responden', async ({ page }) => {
  await page.goto(`${P}proyectos/telar/`); const tela = () => page.locator('[data-cv]').evaluate((c: HTMLCanvasElement) => c.toDataURL().length + c.toDataURL().slice(2000, 2400)); const antes = await tela(); await page.getByRole('radio', { name: 'Sarga' }).click(); expect(await tela()).not.toBe(antes);
  const [baja] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Descargar tela' }).click()]); expect(baja.suggestedFilename()).toBe('telar.png');
  await page.goto(`${P}proyectos/compas/`); const celda = page.locator('[data-r="0"][data-c="1"]'); await celda.click(); await expect(celda).toHaveAttribute('aria-pressed', 'true'); await celda.press('ArrowRight'); await expect(page.locator('[data-r="0"][data-c="2"]')).toBeFocused(); await page.getByRole('button', { name: 'Tocar' }).click(); await expect(page.locator('[data-c].on')).toHaveCount(4); await page.getByRole('button', { name: 'Parar' }).click(); await expect(page.locator('[data-c].on')).toHaveCount(0);
  await page.goto(`${P}proyectos/faro/`); await page.getByRole('button', { name: 'Provocar una caída' }).click(); await expect(page.locator('[data-faro] [data-big]')).toHaveText('Pagos no responde'); await expect(page.locator('[data-log] li')).toHaveCount(4, { timeout: 8000 }); await expect(page.getByRole('button', { name: 'Provocar otra caída' })).toBeEnabled();
});

test('Elena: reserva simulada con validación, confirmación y cambio', async ({ page }) => {
  await page.goto(M); await page.getByRole('link', { name: 'Quiero acompañamiento' }).click(); await expect(page.locator('#b-s')).toHaveValue('mentoria');
  const enviar = page.getByRole('button', { name: 'Confirmar consulta de prueba' }); await enviar.click(); await expect(page.locator('[data-slot-error]')).toContainText('Elige un día');
  await page.locator('[name=dia]:not(:disabled)').nth(2).check({ force: true }); await enviar.click(); await expect(page.locator('[data-slot-error]')).toContainText('Elige una hora');
  const hora = page.locator('[name=hora]:not(:disabled)').first(); const h = (await hora.getAttribute('value'))!; await hora.check({ force: true }); await page.fill('#b-n', 'Ana'); await enviar.click(); await expect(page.locator('#b-e')).toBeFocused(); await page.fill('#b-e', 'ana@example.com'); await enviar.click();
  const t = page.locator('[data-ticket]'); await expect(t).toBeFocused(); await expect(t).toContainText(h); await expect(t).toContainText('Mentoría individual'); await expect(t).toContainText('no se ha guardado ni enviado nada');
  await page.getByRole('button', { name: 'Cambiar día u hora' }).click(); await expect(page.locator('[data-book]')).toBeVisible();
});

test('Elena: método, preguntas, contacto y WhatsApp', async ({ page }) => {
  await page.goto(M); for (const n of ['dos', 'tres', 'cuatro']) await test.step(n, () => page.locator('[data-next-step]').click()); await expect(page.locator('[data-final]')).toBeVisible(); await expect(page.locator('[data-draft]')).toBeHidden(); await page.locator('[data-step="0"]').click(); await expect(page.locator('[data-draft]')).toBeVisible();
  const faq = page.locator('.faq details'); await faq.nth(0).locator('summary').click(); await faq.nth(2).locator('summary').click(); await expect(page.locator('.faq details[open]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Enviar a Elena' }).click(); await expect(page.locator('#contacto .field-error:visible')).toHaveCount(4); await page.fill('#k-n', 'Ana'); await page.fill('#k-e', 'ana@example.com'); await page.fill('#k-m', 'A qué me dedico exactamente'); await page.locator('#k-ok').check(); await page.getByRole('button', { name: 'Enviar a Elena' }).click(); await expect(page.locator('#contacto [data-form-result]')).toContainText('no han salido de este navegador');
  await page.getByRole('button', { name: 'Ver mensaje' }).click(); await expect(page.locator('#wa')).toBeVisible(); await page.keyboard.press('Escape'); await expect(page.locator('#wa')).toBeHidden();
});

test('Elena: la barra se esconde al bajar y vuelve al subir', async ({ page }) => {
  await page.goto(M); const barra = page.locator('[data-top]'); await page.evaluate(() => scrollTo({ top: 1600, behavior: 'instant' })); await expect(barra).toHaveClass(/up/); await page.evaluate(() => scrollTo({ top: 1400, behavior: 'instant' })); await expect(barra).not.toHaveClass(/up/);
});

for (const [ruta, nombre] of [[P, 'Proyectos'], [M, 'Servicios']] as const) test(`menú móvil: ${ruta}`, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await page.goto(ruta); await page.getByRole('button', { name: 'Menú' }).click(); await expect(page.locator('#menu')).toBeVisible(); await page.locator('#menu').getByRole('link', { name: nombre }).click(); await expect(page.locator('#menu')).toBeHidden(); await expect(page).toHaveURL(new RegExp(`#${nombre.toLowerCase()}$`));
});

test('cambio de idioma en las dos webs', async ({ page }) => {
  for (const [r, es, en] of [[P, 'Recorrido', 'Background'], [M, 'Antes de escribirme', 'Before you write to me']] as const) { await page.goto(r); await expect(page.getByRole('heading', { name: es, exact: true })).toBeAttached(); await page.locator('header [data-lang-link]').click(); await expect(page).toHaveURL(new RegExp(`/en/${r}$`)); await expect(page.locator('html')).toHaveAttribute('lang', 'en'); await expect(page.getByRole('heading', { name: en, exact: true })).toBeAttached(); }
});

/* ---------- Daniel Vega, Essential ---------- */
test('Daniel Essential: una página con galería, currículum y formulario', async ({ page }) => {
  await page.goto(PE); await expect(page.locator('h1')).toHaveText('Daniel Vega'); await expect(page.locator('[data-gal] button')).toHaveCount(3);
  await page.getByRole('button', { name: 'Ampliar Telar' }).click(); await expect(page.locator('[data-pos]')).toHaveText('2 / 3'); await page.keyboard.press('Escape'); await expect(page.locator('[data-zoom-dlg]')).toBeHidden();
  const [baja] = await Promise.all([page.waitForEvent('download'), page.getByRole('link', { name: 'Descargar CV' }).click()]); expect(baja.suggestedFilename()).toBe('cv-daniel-vega-es.pdf');
  await page.getByRole('button', { name: 'Enviar mensaje de prueba' }).click(); await expect(page.locator('.field-error:visible')).toHaveCount(3); await page.fill('#f-n', 'Ana'); await page.fill('#f-e', 'ana@example.com'); await page.fill('#f-m', 'Un horario que no se entiende'); await page.getByRole('button', { name: 'Enviar mensaje de prueba' }).click(); await expect(page.locator('[data-form-result]')).toContainText('no han salido de este navegador');
  await page.getByRole('button', { name: 'LinkedIn' }).click(); await expect(page.locator('.note')).toContainText('personaje ficticio');
});

/* ---------- Daniel Vega, Professional ---------- */
test('Daniel Professional: del índice al caso, y del caso a los filtros', async ({ page }) => {
  await page.goto(PP); await expect(page.locator('.index li')).toHaveCount(6); await page.locator('.index').getByRole('link', { name: 'Telar' }).click(); await expect(page).toHaveURL(/professional\/proyectos\/telar\/$/);
  await expect(page.locator('.steps li')).toHaveCount(3); await expect(page.locator('[data-gal] button')).toHaveCount(3); await page.locator('[data-gal] button').first().click(); await expect(page.locator('[data-pos]')).toHaveText('1 / 3'); await page.keyboard.press('Escape');
  await page.locator('aside').getByRole('link', { name: 'Canvas' }).click(); await expect(page).toHaveURL(/tec=Canvas/); await expect(page.locator('[data-works] > li:visible')).toHaveCount(1); await page.getByRole('radio', { name: 'Aplicaciones web' }).click(); await expect(page.locator('[data-none]')).toBeVisible(); await page.getByRole('button', { name: 'Ver todos' }).click(); await expect(page.locator('[data-works] > li:visible')).toHaveCount(6);
});

test('Daniel Professional: trayectoria filtrable y tabla de herramientas', async ({ page }) => {
  await page.goto(`${PP}trayectoria/`); const etapas = page.locator('[data-stages] > li:visible'); await expect(etapas).toHaveCount(7); await page.getByRole('radio', { name: 'Certificados' }).click(); await expect(etapas).toHaveCount(2); await expect(page.locator('[data-k-count]')).toHaveText('2 etapas'); await page.getByRole('radio', { name: 'Todo' }).click(); await expect(etapas).toHaveCount(7);
  const boton = page.getByRole('button', { name: 'Telar' }); await boton.click(); await expect(boton).toHaveAttribute('aria-pressed', 'true'); await expect(page.locator('[data-row]:visible')).toHaveCount(3); await boton.click(); await expect(page.locator('[data-row]:visible')).toHaveCount(await page.locator('[data-row]').count());
});

test('Daniel Professional: formulario que se adapta y tema que se recuerda', async ({ page }) => {
  await page.goto(`${PP}contacto/`); await expect(page.locator('html')).toHaveAttribute('data-theme', 'claro'); await page.locator('#f-t').selectOption({ index: 1 }); await expect(page.locator('label[for=f-m]')).toHaveText('Qué falla en lo que ya tienes');
  await page.getByRole('button', { name: 'Modo claro' }).click(); await expect(page.locator('html')).toHaveAttribute('data-theme', 'oscuro'); await page.goto(PP); await expect(page.locator('html')).toHaveAttribute('data-theme', 'oscuro');
});

for (const ruta of ['', 'proyectos/', 'proyectos/faro/', 'trayectoria/', 'contacto/']) test(`Daniel Professional en oscuro cumple WCAG 2.2 AA: ${ruta || 'inicio'}`, async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.addInitScript(() => localStorage.setItem('dv-tema', 'oscuro')); await page.goto(PP + ruta);
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
});

/* ---------- Daniel Vega, Premium: buscador y consola ---------- */
test('Daniel Premium: el buscador encuentra proyectos y entiende órdenes', async ({ page }) => {
  await page.goto(P); await page.locator('h1').click({ position: { x: 5, y: 5 } }); await page.keyboard.press('/'); const q = page.locator('#q'), sale = page.locator('[data-out]'); await expect(q).toBeFocused();
  await q.fill('ayuda'); await q.press('Enter'); await expect(page.locator('[data-orders] li:visible')).toHaveCount(8); await q.fill('quien eres'); await q.press('Enter'); await expect(sale).toContainText('Desarrollador de software');
  await q.fill('tema claro'); await q.press('Enter'); await expect(page.locator('html')).toHaveAttribute('data-theme', 'claro'); await q.fill('xyz'); await expect(sale).toContainText('Nada con «xyz»'); await q.fill('canvas'); await expect(sale).toHaveText('2 resultados');
  await q.press('ArrowDown'); await expect(page.locator('#buscar').getByRole('link', { name: 'Telar' })).toBeFocused(); await q.fill('descargar cv'); const [baja] = await Promise.all([page.waitForEvent('download'), q.press('Enter')]); expect(baja.suggestedFilename()).toBe('cv-daniel-vega-es.pdf');
  await q.fill('abrir faro'); await q.press('Enter'); await expect(page).toHaveURL(/premium\/proyectos\/faro\/$/);
  await page.getByRole('button', { name: 'Buscar' }).click(); const { violations } = await new AxeBuilder({ page }).include('#buscar').analyze(); expect(violations.map((v) => v.id)).toEqual([]);
});

/* ---------- Elena Martín, Essential ---------- */
test('Elena Essential: carta, servicios, WhatsApp y formulario', async ({ page }) => {
  await page.goto(ME); await expect(page.locator('h1')).toHaveText('Hola, soy Elena'); await expect(page.locator('#servicios li')).toHaveCount(4); await page.getByRole('button', { name: 'Ver mensaje' }).click(); await expect(page.locator('#wa')).toBeVisible(); await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Enviar a Elena' }).click(); await expect(page.locator('#contacto .field-error:visible')).toHaveCount(4); await page.fill('#k-n', 'Ana'); await page.fill('#k-e', 'ana@example.com'); await page.fill('#k-m', 'A qué me dedico exactamente'); await page.locator('#k-ok').check(); await page.getByRole('button', { name: 'Enviar a Elena' }).click(); await expect(page.locator('[data-form-result]')).toContainText('no han salido de este navegador');
});

/* ---------- Elena Martín, Premium ---------- */
const diagnostico = async (page: Page, respuestas: number[], sigue = 'Siguiente', fin = 'Ver mi resultado') => { for (const [i, r] of respuestas.entries()) { await page.locator(`[data-q="${i}"] input`).nth(r).check({ force: true }); await page.getByRole('button', { name: i < respuestas.length - 1 ? sigue : fin, exact: true }).click(); } };

test('Elena Premium: el lápiz corrige la frase', async ({ page }) => {
  await page.goto(MP); await page.getByRole('button', { name: 'Corregir mi frase' }).click(); await expect(page.locator('[data-pen-error]')).toHaveText('Escribe al menos una frase corta.'); await page.getByRole('button', { name: 'Probar con un ejemplo' }).click();
  await expect(page.locator('[data-m-text] .weak')).toHaveText(['apasionada', 'orientada a resultados', 'experta', 'soluciones integrales']); await expect(page.locator('[data-m-text] .keep')).toHaveText(['más de veinte años de experiencia']); await expect(page.locator('[data-th=frase]')).toHaveClass(/done/);
  await page.getByRole('button', { name: 'Escribir otra frase' }).click(); await page.fill('#pen-t', 'Enseño a nadar a personas que tienen miedo al agua <b>x</b>'); await page.getByRole('button', { name: 'Corregir mi frase' }).click(); await expect(page.locator('[data-m-text] span')).toHaveCount(0); await expect(page.locator('[data-m-text]')).toContainText('<b>x</b>'); await expect(page.locator('[data-m-verdict]')).toContainText('No encuentro frases hechas');
});

for (const [res, id, nombre] of [[[0, 0, 0, 0], 'marca', 'Estrategia de marca personal'], [[1, 2, 1, 0], 'comunicacion', 'Consultoría de comunicación'], [[2, 0, 2, 2], 'posicionamiento', 'Posicionamiento profesional'], [[3, 1, 3, 1], 'mentoria', 'Mentoría individual']] as const) test(`Elena Premium: el diagnóstico recomienda ${nombre}`, async ({ page }) => {
  await page.goto(MP); await page.getByRole('button', { name: 'Siguiente', exact: true }).click(); await expect(page.locator('[data-diag-error]')).toHaveText('Elige una respuesta para continuar.'); await diagnostico(page, [...res]);
  await expect(page.locator('[data-res] h3:visible')).toHaveText(nombre); expect(await page.locator('[data-why] li').count()).toBeGreaterThan(1); await expect(page.locator('[data-serv] details').first()).toHaveAttribute('data-s', id); await expect(page.locator('[data-rec]:visible')).toHaveCount(1); await expect(page.locator('#b-s')).toHaveValue(id); await expect(page.locator('[data-wa]')).toHaveValue(new RegExp(nombre));
  await page.getByRole('button', { name: 'Cambiar mis respuestas' }).click(); await expect(page.locator('[data-q="0"]')).toBeVisible();
});

test('Elena Premium: reserva por pasos, zona horaria y calendario', async ({ page }) => {
  await page.goto(MP); await page.getByRole('button', { name: 'Probar con un ejemplo' }).click(); await expect(page.locator('[data-brief]')).toContainText('Soy una profesional apasionada'); const sigue = page.locator('[data-b-next]'); await sigue.click(); await sigue.click(); await expect(page.locator('[data-slot-error]')).toContainText('Elige un día');
  await page.locator('[name=zona]').selectOption('Europe/Madrid'); await page.locator('[name=dia]:not(:disabled)').nth(2).check({ force: true }); await sigue.click(); await expect(page.locator('[data-slot-error]')).toContainText('Elige una hora'); const hora = page.locator('[name=hora]:not(:disabled)').first(); const h = (await hora.getAttribute('value'))!; await hora.check({ force: true }); const dia = (await page.locator('[name=dia]:checked').getAttribute('value'))!;
  await page.locator('[name=zona]').selectOption('Atlantic/Canary'); const antes = `${String(+h.slice(0, 2) - 1).padStart(2, '0')}${h.slice(2)}`; await expect(page.locator('[name=hora]:checked + span')).toHaveText(antes); await sigue.click(); await expect(page.locator('[data-sum]')).toContainText(`${antes} (hora de Canarias)`);
  await sigue.click(); await expect(page.locator('#b-n')).toBeFocused(); await page.fill('#b-n', 'Ana'); await page.fill('#b-e', 'ana@example.com'); await sigue.click(); const t = page.locator('[data-ticket]'); await expect(t).toBeFocused(); await expect(t).toContainText('no se ha guardado ni enviado nada'); await expect(page.locator('[data-th=agenda]')).toHaveClass(/done/);
  const [baja] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Añadir a mi calendario' }).click()]); expect(baja.suggestedFilename()).toBe('consulta-elena-martin.ics'); const ics = await (await import('node:fs/promises')).readFile((await baja.path())!, 'utf8'); expect(ics).toContain(`DTSTART:${dia.replaceAll('-', '')}T`); expect(ics).toContain('END:VCALENDAR');
  const ini = /DTSTART:(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z/.exec(ics)!; const madrid = new Intl.DateTimeFormat('es', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(`${ini[1]}-${ini[2]}-${ini[3]}T${ini[4]}:${ini[5]}:00Z`)); expect(madrid).toBe(h);
  await page.getByRole('button', { name: 'Cambiar día u hora' }).click(); await expect(page.locator('[data-step-b="1"]')).toBeVisible();
});

test('Elena Premium: casos, método, servicios e índice', async ({ page }) => {
  await page.goto(MP); const tabs = page.locator('[data-cases] [role=tab]'); await tabs.nth(1).click(); await expect(page.locator('[data-panel]:visible')).toContainText('Hago muebles'); await tabs.nth(1).press('ArrowRight'); await expect(tabs.nth(2)).toBeFocused(); const barra = page.getByRole('slider', { name: /Lucía Arce/ }); await barra.fill('100'); await expect(barra).toHaveAttribute('aria-valuetext', 'Después'); await expect(page.locator('[data-panel]:visible [data-was]')).toHaveAttribute('aria-hidden', 'true');
  for (const n of ['dos', 'tres', 'cuatro']) await test.step(n, () => page.locator('[data-next-step]').click()); await expect(page.locator('[data-final]')).toBeVisible();
  await page.locator('[data-s=mentoria] summary').click(); await page.getByRole('link', { name: 'Quiero acompañamiento' }).click(); await expect(page.locator('#b-s')).toHaveValue('mentoria');
  await page.getByRole('button', { name: 'Índice' }).click(); await page.locator('#menu').getByRole('link', { name: 'Preguntas' }).click(); await expect(page.locator('#menu')).toBeHidden(); await expect(page).toHaveURL(/#preguntas$/);
});

test('Elena Premium en inglés: corrige, diagnostica y cumple WCAG', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); await page.goto(`en/${MP}`); await page.getByRole('button', { name: 'Try an example' }).click(); await expect(page.locator('[data-m-text] .weak')).toHaveText(['passionate', 'results-oriented', 'expert', 'comprehensive solutions']); await expect(page.locator('[data-m-text] .keep')).toHaveText(['over twenty years of experience']); await expect(page.locator('[data-m-notes]')).toContainText('Better if someone else says it'); await expect(page.locator('[data-marked]')).not.toContainText(/[áéíóúñ¿]/); await diagnostico(page, [0, 0, 0, 0], 'Next', 'See my result'); await page.locator('[data-b-next]').click(); await page.locator('[name=dia]:not(:disabled)').first().check({ force: true });
  const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze(); expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
});

test('cambio de idioma en los niveles nuevos', async ({ page }) => {
  for (const [r, en] of [[PE, 'Three recent projects'], [PP, 'Fewer screens, better thought out'], [ME, "Hello, I'm Elena"], [MP, 'Who do you say you are?']] as const) { await page.goto(r); await page.locator('header [data-lang-link]').click(); await expect(page).toHaveURL(new RegExp(`/en/${r}$`)); await expect(page.getByRole('heading', { name: en, exact: true })).toBeAttached(); }
});

/* ---------- Integración en el showroom ---------- */
test('showroom: Portfolio y Marca personal tienen tres niveles como las demás', async ({ page }) => {
  for (const [id, n, sector] of [['portfolio', 'Daniel Vega', 'Portfolio personal'], ['marca-personal', 'Elena Martín', 'Marca personal']] as const) {
    await page.goto('./'); await page.getByRole('tab', { name: sector }).click(); const panel = page.locator('[data-panel]:visible'); await expect(panel.locator('article')).toHaveCount(3); await panel.getByRole('link', { name: `Abrir la web de ${n} Professional` }).click(); await expect(page).toHaveURL(new RegExp(`/${id}/professional/$`));
    await page.waitForTimeout(600); await page.locator('[data-dock] summary').click(); await page.locator('.sr-levels').getByRole('link', { name: 'Essential' }).click(); await expect(page).toHaveURL(new RegExp(`/${id}/essential/$`));
    await page.goto(`comparar/?sector=${id}`); await expect(page.locator('[data-s]')).toHaveValue(id); await page.goto(`configurador/?sector=${id}&nivel=essential`); await expect(page.locator('.demo-l:visible a')).toHaveAttribute('href', new RegExp(`${id}/essential/$`));
    for (const l of ['essential', 'professional', 'premium']) { await page.goto(`simulador/?demo=${id}/${l}`); await expect(page.frameLocator('[data-frame] iframe').locator('h1')).toBeAttached(); }
  }
  await page.goto('comparar/'); await expect(page.locator('[data-s] option')).toHaveCount(6);
});
