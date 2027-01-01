// @ts-check
/**
 * Recorre un HTML y pasa cada texto visible por una función de traducción.
 * Lo usan el middleware (genera /en/) y scripts/i18n.mjs (comprueba que no falte nada).
 * No interpreta el documento: solo separa etiquetas de texto, así que respeta el marcado al pie de la letra.
 */
const TOKEN = /<!--[\s\S]*?-->|<![^>]*>|<(script|style)\b[^>]*>[\s\S]*?<\/\1>|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>|[^<]+/g;
/** Atributos que una persona llega a leer u oír. Los data-t-* son textos que usa JavaScript. */
const ATTR = /(\s)(alt|title|aria-label|aria-description|aria-roledescription|placeholder|label|data-required|data-level|data-t-[a-z-]+)="([^"]*)"/g;
const META = /^(description|og:title|og:description|og:site_name|og:image:alt)$/;

const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
/** @param {string} s */
export const decode = (s) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : NAMED[/** @type {keyof typeof NAMED} */ (e)] ?? m);
/** @param {string} s */
export const encode = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Un texto merece traducción si contiene al menos dos letras seguidas. */
const wordy = (/** @type {string} */ s) => /\p{L}{2}/u.test(s);

/**
 * @param {string} html
 * @param {{ text: (s: string) => string, href?: (s: string) => string, amounts?: (s: string) => string }} fn
 */
export function transform(html, { text, href, amounts = (s) => s }) {
  /** @param {string} raw */
  const tr = (raw) => {
    const plain = decode(raw).replace(/[ \n\t\r]+/g, ' ');
    const core = plain.trim();
    const out = amounts(wordy(core) ? text(core) : core);
    return out === core ? raw : encode(plain.replace(core, () => out));
  };
  /** @param {unknown} v @returns {unknown} */
  const json = (v) => typeof v === 'string' ? (wordy(v) ? text(v) : v) : Array.isArray(v) ? v.map(json) : v && typeof v === 'object'
    ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'inLanguage' ? 'en' : /^(@|url$|id$|href$|category$|material$|course$|has$|v$|k$|f$|s$|mix$)/.test(k) ? x : json(x)])) : v;
  return html.replace(TOKEN, (tok, raw) => {
    if (tok.startsWith('<!')) return tok;
    if (raw) {
      if (/^<script[^>]*(ld\+json|data-t-json)/.test(tok)) return tok.replace(/>([\s\S]*)<\//, (_, body) => `>${JSON.stringify(json(JSON.parse(body))).replace(/</g, '\\u003c')}</`);
      return tok;
    }
    if (tok[0] !== '<') return tr(tok);
    if (tok[1] === '/') return tok;
    if (/\stranslate="no"/.test(tok)) return tok;
    let t = tok.replace(ATTR, (_, sp, name, value) => `${sp}${name}="${tr(value)}"`);
    if (/^<meta/i.test(t)) {
      const key = /\s(?:name|property)="([^"]+)"/.exec(t)?.[1] ?? '';
      if (META.test(key)) t = t.replace(/\scontent="([^"]*)"/, (_, v) => ` content="${tr(v)}"`);
    }
    if (href && !/\shreflang=/.test(t)) t = t.replace(/(\s)(href|data-page)="([^"]*)"/g, (_, sp, n, v) => `${sp}${n}="${href(v)}"`);
    return t;
  });
}

const NUM = /\d+(?:[.,]\d+)*/g;
/**
 * Busca un texto en el diccionario. Si no está entero, lo compone con piezas que sí estén:
 * «5 dormitorios» → «# dormitorios»; «Carta | Brasa & Olivo, demostración Premium» → título y marca; y los párrafos, frase a frase.
 * @param {Record<string, string>} dict @param {(s: string) => void} [miss] recibe lo que falta
 * @returns {(s: string) => string}
 */
export function translator(dict, miss = () => {}) {
  /** @param {string} es @returns {string | undefined} */
  const exact = (es) => {
    if (dict[es] !== undefined) return dict[es] || es;
    const nums = es.match(NUM); const out = nums ? dict[es.replace(NUM, '#')] : undefined;
    return out === undefined ? undefined : (out || es.replace(NUM, '#')).replace(/#/g, () => nums?.shift() ?? '');
  };
  // «Guardar {x}»: el hueco admite cualquier texto y también se traduce.
  const open = Object.keys(dict).filter((k) => k.includes('{x}')).sort((a, b) => b.length - a.length).map((k) => /** @type {const} */ ([new RegExp(`^${k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace('{x}', '(.+)')}$`), dict[k] || k]));
  /** @param {string} es @returns {string} */
  const tr = (es) => {
    const hit = exact(es); if (hit !== undefined) return hit;
    if (/^(https?:\/\/|www\.)\S+$|^\S+@\S+\.\S+$/.test(es)) return es;
    if (!/\p{L}{2}/u.test(es.replace(/\d{1,3}(?:\.\d{3})*(?:,\d+)?\s(?:€|m²|M€|cm|kg|px)/g, ''))) return es;
    if (es.includes(' | ')) return es.split(' | ').map(tr).join(' | ');
    const demo = /^(.+), demostración (Essential|Professional|Premium)$/.exec(es); if (demo) return `${demo[1]}, ${demo[2]} demo`;
    const home = /^(.+), inicio$/.exec(es); if (home) return `${home[1]}, home`;
    for (const [re, out] of open) { const m = re.exec(es); if (m) return out.replace('{x}', () => tr(m[1])); }
    const parts = es.split(/(?<=[.?!])\s(?=[\p{Lu}¿¡])/u);
    if (parts.length > 1 && parts.some((p) => exact(p) !== undefined)) return parts.map(tr).join(' ');
    miss(es.replace(NUM, '#')); return es;
  };
  return tr;
}
