/** Lógica de la barra del showroom: modo presentación y compartir. */
export {};
const root = document.documentElement;
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;

const bar = $('[data-demo-bar]');
const more = $<HTMLButtonElement>('[data-more]');
const exit = $<HTMLButtonElement>('[data-exit]');
const status = $('[data-bar-status]');
const toast = $('[data-toast]');
const clearParam = () => {
  const next = new URL(location.href);
  next.searchParams.delete('presentacion');
  history.replaceState(history.state, '', next);
};

let toastTimer = 0;
const notify = (text: string) => {
  toast.textContent = text;
  toast.hidden = false;
  status.textContent = text;
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => (toast.hidden = true), 3200);
};

let quiet = 0;
const hush = () => { exit.classList.remove('is-quiet'); clearTimeout(quiet); quiet = window.setTimeout(() => exit.classList.add('is-quiet'), 3500); };
const present = (on: boolean) => {
  try { on ? sessionStorage.setItem('presentacion', '1') : sessionStorage.removeItem('presentacion'); } catch { /* navegación privada */ }
  root.classList.toggle('is-presenting', on);
  if (on) { hush(); closeMore(); exit.focus({ preventScroll: true }); }
  else { clearTimeout(quiet); clearParam(); bar.querySelector<HTMLElement>('[data-present]')!.focus({ preventScroll: true }); }
  window.dispatchEvent(new Event('resize'));
};

const closeMore = () => more.setAttribute('aria-expanded', 'false');

more.addEventListener('click', () => more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true')));
document.addEventListener('pointerdown', (e) => { if (!bar.contains(e.target as Node)) closeMore(); });
bar.querySelector('[data-present]')!.addEventListener('click', () => present(true));
exit.addEventListener('click', () => present(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  if (more.getAttribute('aria-expanded') === 'true') { closeMore(); more.focus(); }
  else if (root.classList.contains('is-presenting')) present(false);
});
bar.querySelector('[data-share]')!.addEventListener('click', async () => {
  const link = location.href;
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url: link }); return; }
    await navigator.clipboard.writeText(link);
    notify('Enlace copiado');
  } catch (err) {
    if ((err as Error).name !== 'AbortError') notify(`Copia este enlace: ${link}`);
  }
});
if (root.classList.contains('is-presenting')) hush();
// Safari restaura páginas desde la caché al volver atrás: se sincroniza el modo.
window.addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  let on = false;
  try { on = sessionStorage.getItem('presentacion') === '1'; } catch { /* sin acceso */ }
  root.classList.toggle('is-presenting', on);
  if (on) hush();
});
