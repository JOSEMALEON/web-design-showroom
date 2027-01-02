/** Hilo de la visita: lo que se responde en un paso llega resumido al siguiente. Vive solo en esta página; al cerrarla se borra. */
export interface Thread { phrase?: string; cut?: number; service?: string; serviceName?: string; why?: string[]; booked?: string }
let now: Thread = {}; const ears = new Set<(s: Thread) => void>();
export const state = { get: () => now, set: (p: Partial<Thread>) => { now = { ...now, ...p }; ears.forEach((f) => f(now)); }, on: (f: (s: Thread) => void) => { ears.add(f); f(now); } };
