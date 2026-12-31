import { url } from '@/lib/url';
export const root = '/arquitectura/professional/';
export const to = (path = '') => url(`${root}${path}`);
export const nav = [
  { path: 'estudio/', label: 'Estudio' },
  { path: 'servicios/', label: 'Servicios', menu: true },
  { path: 'proyectos/', label: 'Proyectos' },
  { path: 'diario/', label: 'Diario' },
];
