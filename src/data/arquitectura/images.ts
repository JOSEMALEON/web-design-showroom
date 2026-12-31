/** Imágenes de la empresa ficticia. Procedencia y licencia: docs/RECURSOS.md */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/arquitectura/*.webp', { eager: true });

const alts = {
  'albariza-1': 'Casa de volúmenes blancos encalados con una puerta añil, junto a una lámina de agua y un olivo, al amanecer',
  'albariza-mediodia': 'La misma casa blanca a mediodía, bajo un cielo azul intenso',
  'albariza-tarde': 'La misma casa blanca al atardecer, con la sombra del olivo sobre la fachada',
  'albariza-noche': 'La misma casa blanca de noche, con las estancias encendidas y reflejadas en el agua',
  'albariza-2': 'Salón de paredes de cal con un gran ventanal cuadrado hacia el olivar y una puerta añil',
  'atico-1': 'Cocina y comedor de roble y piedra clara con tres ventanales al mar y una hornacina de azulejo añil',
  'atico-2': 'Baño con vestidor abierto, lavabo de piedra y pared de azulejo añil con un espejo redondo',
  'atico-antes': 'El mismo ático antes de la reforma: paredes desconchadas y suelo roto frente a los tres ventanales',
  'bodega-1': 'Bodega de tapial con cubierta de hormigón, semienterrada entre viñedos',
  'bodega-2': 'Nave de barricas con muros de tapial y un lucernario lineal en la bóveda',
  'libreria-1': 'Librería bajo bóvedas blancas con estanterías de roble y un rincón de lectura azul',
  'libreria-2': 'Escaparate de madera azul de una librería al anochecer',
  'patio-1': 'Patio blanco con un limonero, canal de agua, suelo de barro y persianas de esparto',
  'patio-2': 'Dormitorio con suelo de barro abierto a un patio, con luz filtrada por esparto',
  'telar-1': 'Oficinas en una antigua nave textil con cubierta en diente de sierra y cortinas añil',
  'telar-2': 'Fachada de ladrillo de una nave textil con un portal blanco de interior añil',
  'telar-antes': 'La misma nave textil abandonada antes de la rehabilitación',
  escalera: 'Escalera de cal blanca iluminada por un lucernario, con un pasamanos añil hundido en el muro',
  materiales: 'Muestras de cal, pigmento añil, esparto, roble, barro y terrazo junto a una maqueta blanca',
  estudio: 'Mesa de trabajo del estudio con maquetas blancas, planos enrollados y muestras de materiales',
} as const;

export type ImageKey = keyof typeof alts;

export function image(key: ImageKey): { src: ImageMetadata; alt: string } {
  const file = files[`/src/assets/arquitectura/${key}.webp`];
  if (!file) throw new Error(`Falta la imagen ${key}`);
  return { src: file.default, alt: alts[key] };
}
