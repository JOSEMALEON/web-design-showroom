import type { PicKey } from '@/data/images';
/** Acabados de la butaca configurable. `mix` multiplica la fotografía en esa zona; precio en céntimos. */
export const fabrics = [
  { id: 'crudo', name: 'Bouclé crudo', add: 0, mix: '#ffffff', page: '#cfd8dc', note: 'Rizo de lana sin teñir.' },
  { id: 'salvia', name: 'Lana salvia', add: 0, mix: '#9aab92', page: '#b9c6b6', note: 'Teñida con hojas de abedul.' },
  { id: 'pizarra', name: 'Lana pizarra', add: 0, mix: '#647d95', page: '#b3c3d0', note: 'Azul grisáceo, sufrido y tranquilo.' },
  { id: 'ocre', name: 'Lana ocre', add: 3000, mix: '#dca23a', page: '#e2c98f', note: 'La más luminosa de la casa.' },
  { id: 'arcilla', name: 'Lana arcilla', add: 3000, mix: '#b0705a', page: '#d9bcb0', note: 'Cálida, para rincones del norte.' },
  { id: 'musgo', name: 'Terciopelo musgo', add: 9000, mix: '#56664a', page: '#adb89d', note: 'Cambia de tono al pasar la mano.' },
] as const;
export const woods = [
  { id: 'natural', name: 'Roble natural', add: 0, mix: '#ffffff', dot: '#c9a06a' },
  { id: 'miel', name: 'Roble miel', add: 1000, mix: '#e6bd86', dot: '#a9713a' },
  { id: 'ahumado', name: 'Roble ahumado', add: 2000, mix: '#8c7a66', dot: '#5b3b26' },
  { id: 'negro', name: 'Roble negro', add: 2000, mix: '#4a4b50', dot: '#24211f' },
] as const;
export const backs = [{ id: 'bajo', name: 'Respaldo Fjell', add: 0 }, { id: 'funda', name: 'Con funda de recambio', add: 14000 }] as const;
/** Colecciones editoriales. Los puntos llevan la posición del producto en la escena, en porcentaje. */
export interface Collection { id: string; name: string; scene: PicKey; lead: string; text: string[]; spots: { id: string; x: number; y: number }[]; also: string[] }
export const collections: Collection[] = [
  { id: 'nieve', name: 'Días de nieve', scene: 'tiendas/salon', lead: 'Cuando anochece a las cuatro, el salón es la casa entera.', text: ['Empezamos por la luz: una sola lámpara baja, a la altura de los ojos de quien lee. Después, un asiento del que cueste levantarse.', 'Todo lo demás son capas. Lana sobre lino, una alfombra que amortigua las pisadas y un taburete que cada día hace un trabajo distinto.'], spots: [{ id: 'butaca-fjell', x: 55, y: 62 }, { id: 'lampara-tre', x: 47, y: 24 }, { id: 'sofa-dal', x: 15, y: 70 }], also: ['manta-ull', 'taburete-knut', 'alfombra-linje'] },
  { id: 'mesa-larga', name: 'Mesa larga', scene: 'tiendas/comedor', lead: 'Una mesa sin esquinas no tiene cabecera.', text: ['La dibujamos ovalada después de un almuerzo con once personas y ocho sillas. Nadie se golpea al levantarse y siempre hay hueco para otro plato.', 'La lámpara va más baja de lo que parece razonable: a setenta centímetros del tablero, la conversación se queda dentro.'], spots: [{ id: 'mesa-oval', x: 42, y: 66 }, { id: 'silla-snor', x: 22, y: 78 }, { id: 'lampara-klokke', x: 38, y: 16 }], also: ['jarrones-sten', 'espejo-mane', 'estanteria-hylle'] },
  { id: 'domingo', name: 'Domingo lento', scene: 'tiendas/alcoba', lead: 'El mejor mueble del dormitorio es no tener prisa.', text: ['Una pared oscura hace que la cama parezca flotar. Sobre ella, solo dos colores que se entiendan: aquí, azul y ocre.', 'El lino se arruga. Dejamos de plancharlo hace años y todo fue a mejor.'], spots: [{ id: 'cojines-vind', x: 62, y: 62 }, { id: 'manta-ull', x: 50, y: 78 }], also: ['taburete-knut', 'espejo-mane', 'lampara-tre'] },
];
