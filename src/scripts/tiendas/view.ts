import { t, money } from '@/scripts/i18n';
import { MAX, keyOf, unit, type Line, type ShopItem } from './cart';
/** Crea un nodo; el texto entra siempre como texto, nunca como HTML. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, string> = {}, ...kids: (Node | string)[]) { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) e.setAttribute(k, v); e.append(...kids); return e; }
const thumb = (id: string) => (document.getElementById('miniaturas') as HTMLTemplateElement).content.querySelector(`[data-thumb="${id}"]`)!.firstElementChild!.cloneNode(true);
export const optionText = (p: ShopItem, l: Line) => p.options.map((o, i) => o.values.find((v) => v.id === l.opts[i])?.label).filter(Boolean).join(', ');
export function lineRow(l: Line, p: ShopItem) {
  const k = keyOf(l); const less = h('button', { type: 'button', 'data-q': '-1', 'aria-label': t('Quitar una unidad de {p}', { p: p.name }) }, '−'); const more = h('button', { type: 'button', 'data-q': '1', 'aria-label': t('Añadir una unidad de {p}', { p: p.name }) }, '+'); more.disabled = l.qty >= MAX;
  const opts = optionText(p, l); const info = h('div', { class: 'l-info' }, h('strong', {}, p.name)); if (opts) info.append(h('span', {}, opts));
  info.append(h('div', { class: 'qty' }, less, h('span', { 'aria-label': t('Cantidad') }, String(l.qty)), more));
  return h('li', { 'data-key': k }, thumb(l.id), info, h('div', { class: 'l-end' }, h('span', { class: 'price' }, money(unit(p, l.opts) * l.qty)), h('button', { type: 'button', 'data-del': '', 'aria-label': t('Eliminar {p}', { p: p.name }) }, t('Eliminar'))));
}
type Cart = ReturnType<typeof import('./cart').createCart>;
/** Conecta una lista de líneas con el carrito y conserva el foco al redibujar. */
export function mountLines(list: HTMLElement, cart: Cart, catalog: Map<string, ShopItem>) {
  cart.watch(() => {
    const f = document.activeElement as HTMLElement | null; const row = f && list.contains(f) ? f.closest<HTMLElement>('[data-key]')?.dataset.key : undefined; const sel = f?.dataset.q ? `[data-q="${f.dataset.q}"]` : '[data-del]';
    list.replaceChildren(...cart.lines.map((l) => lineRow(l, catalog.get(l.id)!)));
    if (row !== undefined) { const r = [...list.children].find((x) => (x as HTMLElement).dataset.key === row); const b = r?.querySelector<HTMLButtonElement>(sel); (b && !b.disabled ? b : (r ?? list.firstElementChild)?.querySelector<HTMLElement>('button') ?? list.closest<HTMLElement>('[tabindex]'))?.focus(); }
  });
  list.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('button'); const k = b?.closest<HTMLElement>('[data-key]')?.dataset.key; if (!b || k === undefined) return; if (b.hasAttribute('data-del')) cart.remove(k); else cart.set(k, cart.lines.find((l) => keyOf(l) === k)!.qty + Number(b.dataset.q)); });
}
/** Rellena [data-t-sub], [data-t-disc], [data-t-ship] y [data-t-total] dentro de un bloque. */
export function paintTotals(root: ParentNode, x: ReturnType<Cart['totals']>) {
  const set = (k: string, v: string) => root.querySelectorAll(`[data-t${k}]`).forEach((e) => (e.textContent = v));
  set('-sub', money(x.subtotal)); set('-disc', `−${money(x.discount)}`); set('-ship', x.delivery ? money(x.delivery) : t('Gratis')); set('-total', money(x.total)); root.querySelectorAll<HTMLElement>('[data-disc-row]').forEach((r) => (r.hidden = !x.discount));
}
export const orderCode = () => `DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
