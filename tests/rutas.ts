import { readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? walk(p) : p.endsWith('index.html') ? [p] : []; });
/** Todas las páginas generadas, relativas a la raíz publicada. */
export const rutas = walk('dist').map((p) => relative('dist', p).replace(/index\.html$/, '')).sort();
export const clave = ['', 'arquitectura/essential/', 'arquitectura/professional/', 'arquitectura/professional/proyectos/', 'arquitectura/professional/contacto/', 'arquitectura/premium/', 'arquitectura/premium/obras/', 'arquitectura/premium/obras/atico-levante/', 'arquitectura/premium/estudio/', 'arquitectura/premium/encargo/'];
