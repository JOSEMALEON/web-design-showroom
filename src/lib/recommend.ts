import type { Question } from '@/config/advisor';
export type Answers = Record<string, string[]>;
/** Suma los puntos de las respuestas y explica el resultado. Función pura: las mismas respuestas dan siempre lo mismo. */
export function recommend(qs: Question[], answers: Answers, limits: { professional: number; premium: number }) {
  const picked = qs.flatMap((q) => q.o.filter((o) => answers[q.k]?.includes(o.v))); const points = picked.reduce((n, o) => n + (o.p ?? 0), 0); const tops = picked.filter((o) => o.top).length;
  const level = tops >= 2 || points >= limits.premium ? 'premium' : points >= limits.professional ? 'professional' : 'essential';
  const uniq = (a: string[]) => [...new Set(a)];
  return { level, points, why: picked.filter((o) => o.why).sort((a, b) => b.p! - a.p!).slice(0, 4).map((o) => o.why!), features: uniq(picked.flatMap((o) => o.f ?? [])), services: uniq(picked.flatMap((o) => o.s ?? [])) };
}
