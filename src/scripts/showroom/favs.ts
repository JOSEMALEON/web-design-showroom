import { createSet } from '@/scripts/store';
import { track } from '@/scripts/analytics';
/** Demostraciones favoritas del showroom: «sector/nivel». */
export const favs = createSet('lws-favoritas');
export const toggleFav = (id: string) => { favs.toggle(id); const [sector, level] = id.split('/'); track('favourite', { sector: sector!, level: level!, state: favs.has(id) ? 'on' : 'off' }); };
/** Botones [data-fav-demo] de cualquier página. */
export function wireFavs() {
  favs.watch(() => document.querySelectorAll<HTMLElement>('[data-fav-demo]').forEach((b) => b.setAttribute('aria-pressed', String(favs.has(b.dataset.favDemo!)))));
  document.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-fav-demo]'); if (b) toggleFav(b.dataset.favDemo!); });
}
