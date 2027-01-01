import type { ImageMetadata } from 'astro';
import type { Product } from './products';
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/tiendas/v/*.webp', { eager: true });
/** Opciones que cambian la fotografía (el tamaño no lo hace). */
export const visual = (p: Product) => p.options.map((o, i) => ({ o, i })).filter(({ o }) => o.name !== 'Tamaño');
/** Fotos de cada combinación: clave = valores visuales unidos por guion. La primera combinación es la foto original. */
export function variants(p: Product): { key: string; src: ImageMetadata }[] {
  const base = p.img.split('/')[1];
  const combos = visual(p).reduce<string[][]>((acc, { o }) => acc.flatMap((a) => o.values.map((v) => [...a, v.id])), [[]]);
  return combos.slice(1).flatMap((c) => { const f = files[`/src/assets/tiendas/v/${base}--${c.join('-')}.webp`]; return f ? [{ key: c.join('-'), src: f.default }] : []; });
}
