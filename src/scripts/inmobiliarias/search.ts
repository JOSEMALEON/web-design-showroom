export interface HomeData { id: string; name: string; type: string; zone: string; price: number; m2: number; beds: number; extras: string[]; calm: number; light: number; city: number }
export interface Query { types: string[]; zone: string; max: number; m2: number; beds: number; extras: string[] }
export const readQuery = (f: FormData | URLSearchParams): Query => ({ types: f.getAll('tipo').map(String).filter(Boolean), zone: String(f.get('zona') ?? ''), max: Number(f.get('precio')) || Infinity, m2: Number(f.get('m2')) || 0, beds: Number(f.get('hab')) || 0, extras: f.getAll('extra').map(String) });
export const matches = (h: HomeData, q: Query) => (!q.types.length || q.types.includes(h.type)) && (!q.zone || h.zone === q.zone) && h.price <= q.max && h.m2 >= q.m2 && h.beds >= q.beds && q.extras.every((e) => h.extras.includes(e));
export const sorters: Record<string, (a: HomeData, b: HomeData) => number> = { precio: (a, b) => a.price - b.price, 'precio-desc': (a, b) => b.price - a.price, m2: (a, b) => b.m2 - a.m2, hab: (a, b) => b.beds - a.beds };
/** Afinidad 0–100: reglas a la vista, sin servicios externos. */
export function affinity(h: HomeData, w: { calm: number; light: number; city: number; beds: number; max: number }) {
  const near = (a: number, b: number) => 1 - Math.abs(a - b) / 4;
  let s = near(h.calm, w.calm) * 25 + near(h.light, w.light) * 20 + near(h.city, w.city) * 25;
  s += h.beds >= w.beds ? 15 : Math.max(0, 15 - (w.beds - h.beds) * 8);
  s += h.price <= w.max ? 15 : Math.max(0, 15 - ((h.price - w.max) / w.max) * 40);
  return Math.round(s);
}
