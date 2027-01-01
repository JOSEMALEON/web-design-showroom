/** Conjunto de identificadores en localStorage. Si el navegador lo bloquea, funciona en memoria hasta cerrar la página. */
export function createSet(key: string, max = Infinity) {
  let ids: string[] = [];
  const read = () => { try { const v = JSON.parse(localStorage.getItem(key) ?? '[]'); if (Array.isArray(v)) ids = v.filter((x): x is string => typeof x === 'string').slice(0, max); } catch { /* en memoria */ } };
  const subs = new Set<(ids: string[]) => void>();
  const save = () => { try { localStorage.setItem(key, JSON.stringify(ids)); } catch { /* en memoria */ } subs.forEach((f) => f(ids)); };
  read();
  addEventListener('storage', (e) => { if (e.key === key) { read(); subs.forEach((f) => f(ids)); } });
  addEventListener('pageshow', (e) => { if (e.persisted) { read(); subs.forEach((f) => f(ids)); } });
  return {
    all: () => [...ids], has: (id: string) => ids.includes(id),
    /** Devuelve false si no cabe. */
    toggle(id: string) { if (ids.includes(id)) ids = ids.filter((x) => x !== id); else { if (ids.length >= max) return false; ids = [...ids, id]; } save(); return true; },
    clear() { ids = []; save(); },
    watch(f: (ids: string[]) => void) { subs.add(f); f(ids); },
  };
}
