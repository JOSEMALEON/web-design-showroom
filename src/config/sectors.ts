/**
 * REGISTRO DE SECTORES
 * Cada sector aporta una empresa o una persona ficticia y sus demostraciones.
 * Lo habitual son tres niveles; una categoría con uno solo en `available` se muestra como demostración única.
 * Las rutas siguen siempre el patrón /<sector>/<nivel>/.
 * Guía para añadir uno nuevo: docs/NUEVOS-SECTORES.md
 */
import type { LevelId } from './levels';
import { company as arquitectura } from '@/data/arquitectura/company';
import { company as restaurantes } from '@/data/restaurantes/company';
import { company as inmobiliarias } from '@/data/inmobiliarias/company';
import { company as tiendas } from '@/data/tiendas/company';
import { company as portfolio } from '@/data/portfolio/person';
import { company as marca } from '@/data/marca-personal/elena';

export interface Sector {
  id: string;
  /** Nombre visible en el showroom. */
  name: string;
  /** Empresa ficticia que protagoniza las demostraciones. */
  company: string;
  description: string;
  available: LevelId[];
}

export const sectors: Sector[] = [
  {
    id: 'arquitectura',
    name: 'Arquitectura e interiorismo',
    company: arquitectura.name,
    description: 'un estudio de arquitectura e interiorismo',
    available: ['essential', 'professional', 'premium'],
  },
  {
    id: 'restaurantes',
    name: 'Restaurantes',
    company: restaurantes.name,
    description: 'un restaurante mediterráneo de brasa',
    available: ['essential', 'professional', 'premium'],
  },
  {
    id: 'inmobiliarias',
    name: 'Inmobiliarias',
    company: inmobiliarias.name,
    description: 'una inmobiliaria de viviendas contemporáneas',
    available: ['essential', 'professional', 'premium'],
  },
  {
    id: 'tiendas',
    name: 'Tiendas online',
    company: tiendas.name,
    description: 'una tienda de mobiliario y decoración',
    available: ['essential', 'professional', 'premium'],
  },
  {
    id: 'portfolio',
    name: 'Portfolio personal',
    company: portfolio.name,
    description: 'un desarrollador que enseña su trabajo',
    available: ['premium'],
  },
  {
    id: 'marca-personal',
    name: 'Marca personal',
    company: marca.name,
    description: 'una consultora de comunicación y marca personal',
    available: ['premium'],
  },
];

/** Sector que protagoniza la página principal. */
export const featuredSector = sectors[0]!;

/** Categorías con varios niveles: las únicas que tiene sentido comparar. */
export const comparable = sectors.filter((s) => s.available.length > 1);
/** El nivel pedido si existe en ese sector; si no, el más alto que tenga. */
export const levelIn = (sector: string, level: LevelId): LevelId => { const a = sectors.find((s) => s.id === sector)!.available; return a.includes(level) ? level : a.at(-1)!; };

export const demoPath = (sector: string, level: LevelId) => `/${sector}/${level}/`;
