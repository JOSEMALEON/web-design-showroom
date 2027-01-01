/** Idiomas. El español es el original; el inglés se genera en /en/ a partir de src/i18n/en/*.json. */
import { transform } from './html.mjs';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const files = import.meta.glob<{ default: Record<string, string> }>('./en/*.json', { eager: true });
const dict: Record<string, string> = Object.assign({}, ...Object.values(files).map((f) => f.default));
const client = import.meta.glob<{ default: Record<string, string> }>('./client/*.json', { eager: true });

/** '' en el diccionario significa «se escribe igual en inglés». */
const text = (es: string) => dict[es] || es;
/** Enlaces internos a páginas: pasan a su versión inglesa. Los recursos (_astro, imágenes) no cambian. */
const href = (v: string) => {
  if (!v.startsWith(`${base}/`) || v.startsWith(`${base}/en/`)) return v;
  const path = v.slice(base.length).split(/[?#]/)[0]!;
  return path.endsWith('/') ? `${base}/en${v.slice(base.length)}` : v;
};

export const isEnglish = (pathname: string) => pathname.startsWith(`${base}/en/`);
/** Misma página en los dos idiomas. */
export function alternates(pathname: string) {
  const es = isEnglish(pathname) ? base + pathname.slice(base.length + 3) : pathname;
  return { es, en: `${base}/en${es.slice(base.length)}` };
}

export function toEnglish(html: string): string {
  const scope = /data-i18n="([^"]*)"/.exec(html)?.[1]?.split(' ') ?? [];
  const words = Object.assign({}, ...['comun', ...scope].map((s) => client[`./client/${s}.json`]?.default ?? {}));
  return transform(html, { text, href })
    .replace('<html lang="es"', '<html lang="en"')
    .replace('content="es_ES"', 'content="en_GB"')
    .replace('</head>', () => `<script type="application/json" id="i18n">${JSON.stringify(words).replace(/</g, '\\u003c')}</script></head>`);
}
