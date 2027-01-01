/**
 * Carrito de las tiendas de demostración. Importes en céntimos enteros, para no arrastrar decimales.
 * Solo guarda identificadores y cantidades: nunca datos de quien compra.
 */
export interface ShopItem { id: string; name: string; price: number; category: string; material: string; isNew: boolean; options: { name: string; values: { id: string; label: string; add: number }[] }[] }
export interface Line { id: string; opts: string[]; qty: number }
export const MAX = 10;
export const keyOf = (l: Pick<Line, 'id' | 'opts'>) => [l.id, ...l.opts].join('|');
export const unit = (p: ShopItem, opts: string[]) => p.price + p.options.reduce((s, o, i) => s + (o.values.find((v) => v.id === opts[i])?.add ?? 0), 0);
export const codes: Record<string, { pct?: number; ship?: boolean }> = { HOGAR10: { pct: 10 }, ENVIO0: { ship: true } };
export const shipping = { normal: { cost: 1490, freeFrom: 30000 }, montaje: { cost: 4900, freeFrom: Infinity } } as const;
export type Ship = keyof typeof shipping;
export function totals(lines: Line[], catalog: Map<string, ShopItem>, code = '', ship: Ship = 'normal') {
  const subtotal = lines.reduce((s, l) => { const p = catalog.get(l.id); return p ? s + unit(p, l.opts) * l.qty : s; }, 0);
  const c = codes[code]; const discount = c?.pct ? Math.round((subtotal * c.pct) / 100) : 0;
  const s = shipping[ship]; const delivery = !lines.length || subtotal - discount >= s.freeFrom || (c?.ship && ship === 'normal') ? 0 : s.cost;
  return { subtotal, discount, delivery, total: subtotal - discount + delivery, units: lines.reduce((n, l) => n + l.qty, 0) };
}
export function createCart(key: string, catalog: Map<string, ShopItem>, persist = true) {
  let lines: Line[] = []; let code = ''; const subs = new Set<() => void>(); const store = () => (persist ? localStorage : sessionStorage);
  const valid = (l: unknown): l is Line => { const x = l as Line; const p = catalog.get(x?.id); return !!p && Array.isArray(x.opts) && x.opts.length === p.options.length && p.options.every((o, i) => o.values.some((v) => v.id === x.opts[i])) && Number.isInteger(x.qty) && x.qty > 0 && x.qty <= MAX; };
  const read = () => { try { const v = JSON.parse(store().getItem(key) ?? '{}'); lines = Array.isArray(v.lines) ? v.lines.filter(valid) : []; code = codes[v.code] ? v.code : ''; } catch { /* en memoria */ } };
  const save = () => { try { store().setItem(key, JSON.stringify({ lines, code })); } catch { /* en memoria */ } subs.forEach((f) => f()); };
  read(); addEventListener('storage', (e) => { if (e.key === key) { read(); subs.forEach((f) => f()); } }); addEventListener('pageshow', (e) => { if (e.persisted) { read(); subs.forEach((f) => f()); } });
  return {
    get lines() { return lines; }, get code() { return code; },
    add(l: Line) { const k = keyOf(l); const same = lines.find((x) => keyOf(x) === k); if (same) same.qty = Math.min(MAX, same.qty + l.qty); else lines = [...lines, { ...l }]; save(); },
    set(k: string, qty: number) { lines = qty < 1 ? lines.filter((l) => keyOf(l) !== k) : lines.map((l) => (keyOf(l) === k ? { ...l, qty: Math.min(MAX, qty) } : l)); save(); },
    remove(k: string) { lines = lines.filter((l) => keyOf(l) !== k); save(); },
    applyCode(c: string) { const up = c.trim().toUpperCase(); if (up && !codes[up]) return false; code = up; save(); return true; },
    clear() { lines = []; code = ''; save(); },
    totals: (ship?: Ship) => totals(lines, catalog, code, ship),
    watch(f: () => void) { subs.add(f); f(); },
  };
}
export const readCatalog = () => new Map((JSON.parse(document.getElementById('catalogo')?.textContent || '[]') as ShopItem[]).map((p) => [p.id, p]));
