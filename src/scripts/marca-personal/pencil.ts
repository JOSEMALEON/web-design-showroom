import { lang, t } from '@/scripts/i18n';
/**
 * Corrector de presentaciones: reglas a la vista, sin servicios externos ni inteligencia artificial.
 * Tacha lo que podría decir cualquiera (weak) y rodea lo que es propio (keep).
 */
type Kind = 'weak' | 'keep';
const L = '\\p{L}'; const rx = (s: string) => new RegExp(`(?<!${L})(?:${s})(?!${L})`, 'giu');
const rules: Record<'es' | 'en', [Kind, RegExp, string][]> = {
  es: [
    ['weak', rx('apasionad[oa]s?(?: (?:de|por) (?:lo que hago|mi trabajo))?|proactiv[oa]s?|dinámic[oa]s?|innovador(?:a|es|as)?|comprometid[oa]s?|creativ[oa]s?|resolutiv[oa]s?|polifacétic[oa]s?|emprendedor(?:a|es|as)?|motivad[oa]s?'), t('Es un adjetivo que te pones tú. Mejor que lo diga otra persona.')],
    ['weak', rx('expert[oa]s?|especialistas?|líder(?:es)?|referentes?|gurús?|consolidad[oa]s?|reconocid[oa]s?'), t('Es un título sin prueba. ¿Qué has hecho que lo demuestre?')],
    ['weak', rx('orientad[oa]s? a(?:l cliente| (?:los )?(?:resultados|objetivos))|(?:gran )?capacidad de (?:trabajo en equipo|liderazgo|adaptación)|trabajo en equipo|soluciones(?: (?:integrales|innovadoras|globales|personalizadas|a medida))?|valor añadido|excelencia|360 ?(?:grados|º)?|sinergias?|amplia (?:experiencia|trayectoria)|alto rendimiento|llave en mano'), t('Esto vale para mil personas más.')],
    ['keep', rx(`(?:más de |casi )?(?:\\d+|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|doce|quince|veinte|treinta|cuarenta) (?:años|meses|personas|proyectos|libros|equipos|países|clientes|alumnos)(?: de experiencia)?`), t('Es un dato. Quédatelo y cuenta qué hay detrás.')],
    ['keep', rx(`ayudo a(?: ${L}+){1,4}`), t('Aquí empieza lo interesante: a quién ayudas.')],
  ],
  en: [
    ['weak', rx('passionate(?: about (?:what I do|my work))?|proactive|dynamic|innovative|committed|creative|driven|motivated|entrepreneurial|versatile'), t('Es un adjetivo que te pones tú. Mejor que lo diga otra persona.')],
    ['weak', rx('experts?|specialists?|leaders?|leading|gurus?|renowned|established|ninja'), t('Es un título sin prueba. ¿Qué has hecho que lo demuestre?')],
    ['weak', rx('results?[- ](?:driven|oriented|focused)|customer[- ](?:focused|centric)|team ?(?:player|work)|(?:comprehensive|end-to-end|innovative|tailored|bespoke|turnkey) solutions?|solutions?|added value|excellence|synerg(?:y|ies)|extensive experience|proven track record|high[- ]performance|360(?: degrees)?'), t('Esto vale para mil personas más.')],
    ['keep', rx(`(?:over |more than |almost )?(?:\\d+|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|forty) (?:years|months|people|projects|books|teams|countries|clients|students)(?:['’]? (?:of )?experience)?`), t('Es un dato. Quédatelo y cuenta qué hay detrás.')],
    ['keep', rx(`I help(?: ${L}+){1,4}`), t('Aquí empieza lo interesante: a quién ayudas.')],
  ],
};
export interface Part { text: string; kind?: Kind; n?: number }
export function review(text: string) {
  const hits: { at: number; end: number; kind: Kind; note: string }[] = [];
  for (const [kind, re, note] of rules[lang]) for (const m of text.matchAll(re)) { const at = m.index, end = at + m[0].length; if (!hits.some((h) => at < h.end && end > h.at)) hits.push({ at, end, kind, note }); }
  hits.sort((a, b) => a.at - b.at);
  const parts: Part[] = []; let at = 0; hits.forEach((h, n) => { if (h.at > at) parts.push({ text: text.slice(at, h.at) }); parts.push({ text: text.slice(h.at, h.end), kind: h.kind, n }); at = h.end; }); if (at < text.length) parts.push({ text: text.slice(at) });
  /* Una nota por motivo, con todas las palabras a las que se refiere. */
  const notes = [...new Set(hits.map((h) => h.note))].map((n) => ({ word: hits.filter((h) => h.note === n).map((h) => text.slice(h.at, h.end)).join(', '), text: n }));
  const words = text.split(' ').length; if (words > 28) notes.push({ word: '', text: t('Son {n} palabras. Nadie las aguanta de pie: prueba con la mitad.', { n: words }) });
  const cut = hits.filter((h) => h.kind === 'weak').length, keep = hits.length - cut;
  const verdict = !cut ? t('No encuentro frases hechas. Veamos ahora si le llega a quien tiene que llegarle.') : keep ? t('Tacha lo azul y empieza por lo rodeado. Ahí está tu historia.') : t('Si tachamos lo azul, queda muy poco tuyo. Es lo más habitual, y tiene arreglo.');
  return { parts, notes, cut, verdict };
}
