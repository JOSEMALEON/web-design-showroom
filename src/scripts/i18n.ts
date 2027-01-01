/** Textos que escribe JavaScript. El español es la clave; /en/ trae su diccionario en #i18n. */
const words: Record<string, string> = JSON.parse(document.getElementById('i18n')?.textContent || '{}');
export const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
export const locale = lang === 'en' ? 'en-GB' : 'es-ES';
/** t('{n} platos', { n: 3 }) */
export const t = (es: string, vars: Record<string, string | number> = {}) =>
  (words[es] || es).replace(/\{(\w+)\}/g, (m, k) => String(vars[k] ?? m));
export const money = (cents: number, decimals = true) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', minimumFractionDigits: decimals ? 2 : 0, maximumFractionDigits: decimals ? 2 : 0 }).format(cents / 100);
export const longDate = (iso: string) => new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(`${iso}T12:00`));
