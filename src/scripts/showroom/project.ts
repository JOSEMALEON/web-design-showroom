/** Preferencias del proyecto entre recomendador, configurador y presupuesto. Nunca guarda datos personales. */
export interface Project { sector: string; level: string; kind: string; nuevo: string; features: string[] }
const KEY = 'lws-proyecto'; const empty: Project = { sector: '', level: '', kind: '', nuevo: '', features: [] }; let memory = { ...empty };
export const getProject = (): Project => { try { const v = JSON.parse(localStorage.getItem(KEY) ?? 'null'); if (v && typeof v === 'object') { const s = (x: unknown) => (typeof x === 'string' ? x : ''); return { sector: s(v.sector), level: s(v.level), kind: s(v.kind), nuevo: s(v.nuevo), features: Array.isArray(v.features) ? v.features.filter((x: unknown) => typeof x === 'string') : [] }; } } catch { /* en memoria */ } return memory; };
export const saveProject = (p: Partial<Project>) => { const { sector, level, kind, nuevo, features } = { ...getProject(), ...p }; memory = { sector, level, kind, nuevo, features }; try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* en memoria */ } };
export const clearProject = () => { memory = { ...empty }; try { localStorage.removeItem(KEY); } catch { /* en memoria */ } };
