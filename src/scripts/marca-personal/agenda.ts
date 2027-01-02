import { dayISO, hash } from '@/scripts/slots'; import { t, locale, longDate } from '@/scripts/i18n';
/** Calendario inventado de Elena: tres semanas desde mañana, de lunes a viernes, con horas ocupadas al azar pero siempre las mismas. */
export const hours = ['09:30', '10:30', '12:00', '13:00', '16:00', '17:30', '19:00'];
export const open = (d: string) => hours.filter((h) => hash(`${d} ${h}`) > .45);
export const radio = (name: string, value: string, label: string, aria: string, off: boolean) => { const l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'); i.type = 'radio'; i.name = name; i.value = value; i.disabled = off; i.setAttribute('aria-label', off ? t('{d}, completo', { d: aria }) : aria); s.textContent = label; l.append(i, s); return l; };
export const fillDays = (box: HTMLElement) => {
  const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(12); while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1); const first = dayISO(d); d.setDate(d.getDate() - (d.getDay() - 1));
  for (let i = 0; i < 15; i++) { const iso = dayISO(d); const txt = new Intl.DateTimeFormat(locale, i === 0 || d.getDate() < 4 && d.getDay() === 1 || d.getDate() === 1 ? { day: 'numeric', month: 'short' } : { day: 'numeric' }).format(d); box.append(radio('dia', iso, txt, longDate(iso), iso < first || !open(iso).length)); d.setDate(d.getDate() + (d.getDay() === 5 ? 3 : 1)); }
};
/** Instante real de una hora de Madrid, con su horario de verano. */
export const madrid = (day: string, hour: string) => { const guess = new Date(`${day}T${hour}:00Z`); const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(guess).map((x) => [x.type, x.value])); const seen = Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:00Z`); return new Date(guess.getTime() - (seen - guess.getTime())); };
