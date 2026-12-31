import type { Project } from '@/data/arquitectura/projects';
import { projects } from '@/data/arquitectura/projects';
import { url } from '@/lib/url';

export const root = '/arquitectura/premium/';
export const to = (path = '') => url(`${root}${path}`);

/** Cada obra tiene su mejor hora: ese orden estructura toda la web Premium. */
const hours: Record<string, string> = {
  'casa-albariza': '07:10', 'nave-telar': '10:30', 'casa-del-limonero': '12:00',
  'atico-levante': '16:20', 'bodega-tierra-honda': '19:40', 'libreria-entrelineas': '21:15',
};
export const works: (Project & { hour: string })[] = projects
  .map((p) => ({ ...p, hour: hours[p.slug]! }))
  .sort((a, b) => a.hour.localeCompare(b.hour));

/** Las cuatro luces de la portada. */
export const lights = [
  { id: 'alba', hour: '07:10', image: 'albariza-1' as const, line: 'Casas que saben qué hora es', note: 'Amanece en Casa Albariza. Avanza y pasará un día entero.' },
  { id: 'cenit', hour: '13:30', image: 'albariza-mediodia' as const, line: 'A mediodía, sombra propia', note: 'El vuelo de la planta alta cubre el salón cuando el sol está en lo más alto.' },
  { id: 'tarde', hour: '19:45', image: 'albariza-tarde' as const, line: 'El olivo dibuja la fachada', note: 'La cal recoge la última luz y la sombra del árbol termina el proyecto.' },
  { id: 'noche', hour: '22:00', image: 'albariza-noche' as const, line: 'De noche, la casa es el farol', note: 'Toda la luz del día vuelve a salir por las ventanas.' },
];
export const materials = {
  cal: { name: 'Cal', color: '#f2efe6' }, tapial: { name: 'Tapial', color: '#c08b56' }, ladrillo: { name: 'Ladrillo', color: '#ab6248' }, madera: { name: 'Madera', color: '#a97f52' },
};
