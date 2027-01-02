import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('index.html') ? [p] : []; });
/** Todas las páginas generadas, relativas a la raíz publicada. */
export const rutas = walk('dist').map((p) => relative('dist', p).replace(/index\.html$/, '')).sort();
const demos = ['arquitectura', 'restaurantes', 'inmobiliarias', 'tiendas', 'portfolio', 'marca-personal'].flatMap((s) => ['essential', 'professional', 'premium'].map((n) => `${s}/${n}/`));
/** Páginas en las que se pasa axe: todas las herramientas, las portadas y una página de cada tipo. */
export const clave = ['', 'simulador/', 'comparar/', 'recomendador/', 'configurador/', 'servicios/', 'favoritos/', 'privacidad/', ...demos,
  'arquitectura/professional/proyectos/', 'arquitectura/professional/contacto/', 'arquitectura/premium/obras/', 'arquitectura/premium/obras/atico-levante/', 'arquitectura/premium/estudio/', 'arquitectura/premium/encargo/',
  'restaurantes/professional/carta/', 'restaurantes/professional/reservas/', 'restaurantes/premium/degustacion/', 'restaurantes/premium/reserva/',
  'inmobiliarias/professional/propiedades/', 'inmobiliarias/professional/contacto/', 'inmobiliarias/premium/explorar/', 'inmobiliarias/premium/vivienda/atico-del-puerto/', 'inmobiliarias/premium/comparar/', 'inmobiliarias/premium/visita/',
  'tiendas/essential/carrito/', 'tiendas/professional/catalogo/', 'tiendas/professional/carrito/', 'tiendas/premium/configurador/', 'tiendas/premium/comparar/',
  ...['marea', 'anden', 'telar', 'compas', 'faro', 'umbral'].map((p) => `portfolio/premium/proyectos/${p}/`), 'portfolio/premium/cv/', 'portfolio/professional/proyectos/', 'portfolio/professional/proyectos/telar/', 'portfolio/professional/trayectoria/', 'portfolio/professional/contacto/',
  'en/', 'en/recomendador/', 'en/restaurantes/premium/', 'en/tiendas/premium/'];
/** Portadas y páginas clave también en inglés: sus palabras miden distinto. */
export const textos = [...new Set([...clave, ...clave.filter((r) => !r.startsWith('en/')).map((r) => `en/${r}`), 'restaurantes/professional/la-casa/', 'restaurantes/professional/eventos/', 'inmobiliarias/professional/firma/', 'tiendas/premium/colecciones/nieve/'])];
