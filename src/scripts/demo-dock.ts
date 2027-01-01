/** Botón flotante del showroom. Sin JavaScript, el menú se abre igual y los enlaces funcionan. */
import { t } from './i18n';
import { track } from './analytics';
import { favs, toggleFav } from './showroom/favs';
const dock = document.querySelector<HTMLElement>('[data-dock]')!;
const exit = document.querySelector<HTMLButtonElement>('[data-exit]')!;
const toast = document.querySelector<HTMLElement>('[data-toast]')!;
const menu = dock.querySelector('details')!;
const sector = dock.dataset.sector!, level = dock.dataset.levelId!, id = `${sector}/${level}`;

if (self !== top) { dock.remove(); exit.remove(); toast.remove(); }
else {
  let timer = 0;
  const notify = (text: string, ms = 3200) => { toast.textContent = text; clearTimeout(timer); timer = window.setTimeout(() => (toast.textContent = ''), ms); };
  const close = () => { menu.open = false; };
  document.addEventListener('pointerdown', (e) => { if (!dock.contains(e.target as Node)) close(); });
  dock.addEventListener('focusout', (e) => { if (e.relatedTarget && !dock.contains(e.relatedTarget as Node)) close(); });
  window.addEventListener('pageshow', close);
  track('demo_open', { sector, level });

  dock.querySelector('[data-sector-go]')!.addEventListener('change', (e) => { const o = (e.target as HTMLSelectElement).selectedOptions[0]!; location.href = o.dataset.page!; });
  const fav = dock.querySelector<HTMLElement>('[data-fav]')!;
  favs.watch(() => { const on = favs.has(id); fav.setAttribute('aria-pressed', String(on)); });
  fav.addEventListener('click', () => { toggleFav(id); notify(favs.has(id) ? t('Guardada en tus favoritas') : t('Quitada de tus favoritas')); });

  // Presentación: la web queda limpia y se mantiene así al cambiar de página. Se sale con el punto de la esquina o con Escape.
  const KEY = 'lws-presentacion'; let on = false;
  const store = (v: boolean) => { try { if (v) sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); } catch { /* solo en esta página */ } };
  const present = (v: boolean, say = true) => {
    on = v; store(v); dock.hidden = v; exit.hidden = !v; close();
    if (say) { track('presentation', { state: v ? 'on' : 'off' }); notify(v ? t('Modo presentación. Para salir, toca el punto de la esquina o pulsa Escape.') : t('Has salido de la presentación'), v ? 4500 : 2500); (v ? exit : dock.querySelector<HTMLElement>('summary')!).focus({ preventScroll: true }); }
  };
  dock.querySelector('[data-present]')!.addEventListener('click', () => present(true)); exit.addEventListener('click', () => present(false));
  try { if (sessionStorage.getItem(KEY)) present(true, false); } catch { /* sin memoria de sesión */ }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menu.open) { close(); menu.querySelector('summary')!.focus(); } else if (on && !document.querySelector('dialog[open]')) present(false);
  });

  dock.querySelector('[data-share]')!.addEventListener('click', async () => {
    const link = location.href; track('share', { sector, level });
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: document.title, url: link });
      else { await navigator.clipboard.writeText(link); notify(t('Enlace copiado')); }
      close();
    } catch (err) { if ((err as Error).name !== 'AbortError') notify(t('Copia este enlace: {l}', { l: link })); }
  });
}
