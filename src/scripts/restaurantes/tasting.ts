export interface TDish { id: string; name: string; text: string; course: string; has: string[]; veg: boolean; vegan: boolean }
const plan: Record<number, string[]> = {
  4: ['empezar', 'huerta', 'mar', 'dulce'],
  6: ['empezar', 'huerta', 'mar', 'mar', 'campo', 'dulce'],
  8: ['empezar', 'empezar', 'huerta', 'huerta', 'mar', 'mar', 'campo', 'dulce'],
};
/** Compone el menú respetando lo ya elegido que siga siendo válido. Si un apartado se agota, toma otro plato salado. */
export function compose(pool: TDish[], n: number, keep: TDish[] = []): TDish[] {
  const slots = plan[n] ?? Array.from({ length: Math.min(n, pool.length) }, () => 'empezar'); const used = new Set<TDish>();
  const pick = (ok: (d: TDish) => boolean) => [...keep, ...pool].find((d) => pool.includes(d) && !used.has(d) && ok(d));
  return slots.flatMap((c) => { const d = pick((x) => x.course === c) ?? (c === 'dulce' ? pick(() => true) : pick((x) => x.course !== 'dulce') ?? pick(() => true)); if (!d) return []; used.add(d); return [d]; })
    .sort((a, b) => Number(a.course === 'dulce') - Number(b.course === 'dulce'));
}
