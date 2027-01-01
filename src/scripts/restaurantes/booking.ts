/** Disponibilidad simulada: depende solo del día, la hora y la mesa, así que siempre da lo mismo. */
export const dayISO = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 2 ** 32; };
export const free = (day: string, hour: string, guests: number) => hash(`${day} ${hour}`) > .18 + guests * .03;
export const tableFree = (day: string, hour: string, table: string) => hash(`${table}|${day}|${hour}`) > .34;
