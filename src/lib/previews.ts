import type { ImageMetadata } from 'astro';
import type { LevelId } from '@/config/levels';
/** Capturas reales de las demostraciones: npm run previews las regenera. */
const shots = import.meta.glob<{ default: ImageMetadata }>('/src/assets/previews/*.webp', { eager: true });
export const shot = (sector: string, level: LevelId, view: 'hoja' | 'escritorio' | 'movil') => { const f = shots[`/src/assets/previews/${sector}-${level}-${view}.webp`]; if (!f) throw new Error(`Falta la captura ${sector}-${level}-${view}: ejecuta npm run previews`); return f.default; };
