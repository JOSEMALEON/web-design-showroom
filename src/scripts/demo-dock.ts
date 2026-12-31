/** Botón flotante del showroom: cierre del menú y compartir. Sin JavaScript, el menú se abre igual. */
export {};
const dock = document.querySelector<HTMLElement>('[data-dock]')!;
const menu = dock.querySelector('details')!;
const toast = document.querySelector<HTMLElement>('[data-toast]')!;

let timer = 0;
const notify = (text: string) => {
  toast.textContent = text;
  clearTimeout(timer);
  timer = window.setTimeout(() => (toast.textContent = ''), 3200);
};

document.addEventListener('pointerdown', (e) => { if (!dock.contains(e.target as Node)) menu.open = false; });
dock.addEventListener('focusout', (e) => { if (e.relatedTarget && !dock.contains(e.relatedTarget as Node)) menu.open = false; });
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary')!.focus();
});
// Safari restaura la página tal como quedó al volver atrás: el menú vuelve cerrado.
window.addEventListener('pageshow', () => (menu.open = false));

dock.querySelector('[data-share]')!.addEventListener('click', async () => {
  const link = location.href;
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ title: document.title, url: link });
    else { await navigator.clipboard.writeText(link); notify('Enlace copiado'); }
    menu.open = false;
  } catch (err) {
    if ((err as Error).name !== 'AbortError') notify(`Copia este enlace: ${link}`);
  }
});
