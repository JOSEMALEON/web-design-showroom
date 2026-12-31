import type { ImageKey } from './images';

export const categories = [
  { id: 'vivienda', label: 'Vivienda' },
  { id: 'reforma', label: 'Reforma' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'trabajo', label: 'Trabajo' },
] as const;
export type CategoryId = (typeof categories)[number]['id'];

export interface Project {
  slug: string;
  title: string;
  category: CategoryId;
  place: string;
  year: number;
  area: number;
  duration: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  images: ImageKey[];
  before?: ImageKey;
  materials: { name: string; color: string }[];
  /** Frase que abre la obra en Premium. */
  verse: string;
  /** Color dominante de la obra. */
  tone: string;
  /** Detalles explorables sobre la segunda imagen; x e y en porcentaje. */
  spots: { x: number; y: number; title: string; text: string }[];
}

export const projects: Project[] = [
  {
    slug: 'casa-albariza',
    title: 'Casa Albariza',
    category: 'vivienda',
    place: 'Campiña del sur',
    year: 2024,
    area: 286,
    duration: '18 meses',
    summary: 'Dos volúmenes de cal desplazados para que cada estancia tenga su propia hora de sol.',
    challenge: 'Un olivar sin sombra, con cuarenta grados en verano y una familia que quería vivir con las puertas abiertas.',
    solution: 'Giramos la planta alta sobre la baja. El vuelo protege el salón a mediodía y deja entrar el sol bajo del invierno hasta el fondo de la casa.',
    result: 'La casa pasa los meses templados sin climatización. La lámina de agua refresca el aire antes de que cruce el salón.',
    images: ['albariza-1', 'albariza-2', 'escalera'],
    materials: [{ name: 'Cal apagada', color: '#f3f1ea' }, { name: 'Añil', color: '#26388f' }, { name: 'Roble', color: '#b98f5f' }],
    verse: 'Una casa que gira para mirar al sol',
    tone: '#d8dcec',
    spots: [
      { x: 12, y: 42, title: 'Puerta añil', text: 'Pigmento natural sobre madera maciza. Marca el paso entre el día y la noche de la casa.' },
      { x: 52, y: 38, title: 'Ventanal de tres metros', text: 'Orientado a sureste. El sol toca el sofá a las nueve y se retira antes de las doce.' },
      { x: 73, y: 74, title: 'Banco de roble', text: 'Una sola pieza, cortada del mismo tronco que la mesa del comedor.' },
    ],
  },
  {
    slug: 'atico-levante',
    title: 'Ático Levante',
    category: 'reforma',
    place: 'Costa mediterránea',
    year: 2025,
    area: 142,
    duration: '9 meses',
    summary: 'Una vivienda cerrada durante veinte años que vuelve a mirar al mar desde la cocina.',
    challenge: 'Humedades, instalaciones inservibles y un pasillo que dejaba el mar en la habitación que nadie usaba.',
    solution: 'Llevamos la cocina al frente y alineamos la isla con los tres ventanales. La hornacina original se conserva, revestida de azulejo hecho a mano.',
    result: 'La luz llega ahora hasta la entrada. Lo que era un pasillo es una pared de roble que guarda todo lo demás.',
    images: ['atico-1', 'atico-2', 'materiales'],
    before: 'atico-antes',
    materials: [{ name: 'Azulejo añil', color: '#2b4a84' }, { name: 'Roble claro', color: '#c9a577' }, { name: 'Terrazo', color: '#dcd4c8' }],
    verse: 'El mar, por fin, en la cocina',
    tone: '#cfe0ea',
    spots: [
      { x: 56, y: 26, title: 'Azulejo hecho a mano', text: 'Cada pieza refleja la luz en un ángulo distinto. La pared cambia de azul a lo largo del día.' },
      { x: 51, y: 65, title: 'Lavabo de piedra', text: 'Tallado en un solo bloque, con el rebosadero oculto.' },
      { x: 86, y: 48, title: 'Vestidor abierto', text: 'Sin puertas para que la ventilación cruzada alcance toda la planta.' },
    ],
  },
  {
    slug: 'bodega-tierra-honda',
    title: 'Bodega Tierra Honda',
    category: 'comercial',
    place: 'Interior de viñedos',
    year: 2023,
    area: 1240,
    duration: '26 meses',
    summary: 'Un muro de tapial de noventa metros levantado con la misma tierra de la excavación.',
    challenge: 'Conservar el vino a temperatura estable sin máquinas y sin que el edificio compitiera con el paisaje.',
    solution: 'Enterramos la nave de barricas y usamos la tierra extraída para construir los muros. La cubierta vegetal continúa la ladera.',
    result: 'La sala de crianza se mantiene estable todo el año. Desde el camino solo se ve una línea de hormigón y las viñas.',
    images: ['bodega-1', 'bodega-2'],
    materials: [{ name: 'Tapial', color: '#b9834f' }, { name: 'Hormigón', color: '#b8b2a8' }, { name: 'Roble de barrica', color: '#8c5a34' }],
    verse: 'Construida con su propio agujero',
    tone: '#e6cda3',
    spots: [
      { x: 50, y: 20, title: 'Lucernario lineal', text: 'Una sola línea de luz del norte recorre los cuarenta metros de la bóveda.' },
      { x: 15, y: 22, title: 'Muro de tapial', text: 'Las franjas son las jornadas de trabajo: cada color corresponde a una tongada.' },
      { x: 50, y: 62, title: 'Salida al viñedo', text: 'El recorrido de la visita termina donde empieza la uva.' },
    ],
  },
  {
    slug: 'libreria-entrelineas',
    title: 'Librería Entrelíneas',
    category: 'comercial',
    place: 'Casco histórico',
    year: 2022,
    area: 118,
    duration: '5 meses',
    summary: 'Bóvedas recuperadas, ocho mil libros y un rincón azul para perder la tarde.',
    challenge: 'Un almacén con falsos techos que ocultaban tres bóvedas del siglo pasado, y muy poca superficie de pared.',
    solution: 'Descubrimos las bóvedas y dejamos que las estanterías siguieran su curva. El arco ciego pasó a ser un lugar para sentarse a leer.',
    result: 'La gente se queda más tiempo. El rincón azul tiene lista de espera los sábados.',
    images: ['libreria-1', 'libreria-2'],
    materials: [{ name: 'Madera pintada', color: '#1f4c86' }, { name: 'Roble aceitado', color: '#a8703d' }, { name: 'Cal', color: '#efe9de' }],
    verse: 'Un sitio para perder la tarde',
    tone: '#e8dcc7',
    spots: [
      { x: 38, y: 62, title: 'Escaparate mesa', text: 'El escaparate es una mesa de lectura: los libros se cambian desde dentro, a la vista de la calle.' },
      { x: 66, y: 62, title: 'Puerta recuperada', text: 'La carpintería original, restaurada y pintada con el azul del zócalo.' },
    ],
  },
  {
    slug: 'casa-del-limonero',
    title: 'Casa del Limonero',
    category: 'vivienda',
    place: 'Pueblo de la sierra',
    year: 2023,
    area: 174,
    duration: '14 meses',
    summary: 'Una casa entre medianeras organizada alrededor del único árbol que ya estaba allí.',
    challenge: 'Un solar estrecho, tres vecinos y un limonero de sesenta años en mitad de la parcela.',
    solution: 'El árbol se quedó y la casa se apartó. Todas las estancias se abren al patio y las persianas de esparto regulan la luz a mano.',
    result: 'No hay ninguna habitación sin luz natural, y el patio está siempre varios grados por debajo de la calle.',
    images: ['patio-1', 'patio-2'],
    materials: [{ name: 'Barro cocido', color: '#b0623f' }, { name: 'Esparto', color: '#c49a5a' }, { name: 'Cal', color: '#f4f2ec' }],
    verse: 'El árbol se quedó, la casa se apartó',
    tone: '#f0dcb8',
    spots: [
      { x: 10, y: 24, title: 'Persiana de esparto', text: 'Tejida a mano. Deja pasar el aire y dibuja la hora en la pared.' },
      { x: 78, y: 40, title: 'Puerta al patio', text: 'Las dos hojas se pliegan contra el muro y desaparecen.' },
      { x: 62, y: 82, title: 'Suelo continuo', text: 'El mismo barro dentro y fuera, colocado sin escalón.' },
    ],
  },
  {
    slug: 'nave-telar',
    title: 'Nave Telar',
    category: 'trabajo',
    place: 'Antiguo polígono textil',
    year: 2025,
    area: 960,
    duration: '12 meses',
    summary: 'Una hilatura abandonada convertida en oficina para sesenta personas, sin perder un solo lucernario.',
    challenge: 'Una cubierta con goteras, una acústica imposible y un edificio que todos daban por perdido.',
    solution: 'Restauramos los dientes de sierra, que dan luz del norte constante, y colgamos cortinas de lana que absorben el ruido y dividen el espacio.',
    result: 'Se trabaja con luz natural casi toda la jornada. Las salas aparecen y desaparecen con un gesto.',
    images: ['telar-1', 'telar-2'],
    before: 'telar-antes',
    materials: [{ name: 'Ladrillo original', color: '#9d5b43' }, { name: 'Lana añil', color: '#234a8c' }, { name: 'Acero blanco', color: '#e9ebea' }],
    verse: 'La nave que volvió a tejer',
    tone: '#d5dde2',
    spots: [
      { x: 50, y: 58, title: 'Portal añil', text: 'La única pieza nueva en fachada. Señala la entrada sin tocar el ladrillo.' },
      { x: 52, y: 27, title: 'Diente de sierra', text: 'Diez lucernarios restaurados, todos orientados al norte.' },
      { x: 30, y: 55, title: 'Abedules', text: 'Plantados donde antes se descargaban las balas de algodón.' },
    ],
  },
];

export const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)!.label;
