import type { ImageKey } from './images';

export interface Service {
  slug: string;
  title: string;
  short: string;
  text: string;
  includes: string[];
  image: ImageKey;
}

export const services: Service[] = [
  {
    slug: 'obra-nueva',
    title: 'Vivienda de obra nueva',
    short: 'Casas proyectadas a partir del terreno, el clima y la forma de vivir de cada familia.',
    text: 'Empezamos por el solar: orientación, vientos, vistas y normativa. De ahí sale un primer volumen en maqueta que puedes girar, abrir y discutir con nosotros antes de dibujar un solo plano definitivo.',
    includes: ['Estudio solar del terreno', 'Maqueta física y digital', 'Proyecto básico y de ejecución', 'Tramitación de licencias'],
    image: 'albariza-1',
  },
  {
    slug: 'reforma',
    title: 'Reforma integral',
    short: 'Pisos, casas y edificios que recuperan la luz y ganan metros útiles.',
    text: 'Una buena reforma empieza por entender qué merece quedarse. Levantamos el estado actual, detectamos lo que el edificio esconde y proponemos una distribución que aproveche ventanas, alturas y circulaciones.',
    includes: ['Levantamiento del estado actual', 'Dos propuestas de distribución', 'Mediciones partida a partida', 'Coordinación de oficios'],
    image: 'atico-1',
  },
  {
    slug: 'interiorismo',
    title: 'Interiorismo',
    short: 'Materiales, mobiliario e iluminación elegidos para durar y para usarse.',
    text: 'Trabajamos con muestras reales, a tamaño grande y en el propio espacio, porque un color de catálogo nunca se comporta igual en tu pared. Diseñamos también las piezas que no existen.',
    includes: ['Paleta de materiales in situ', 'Mobiliario a medida', 'Proyecto de iluminación', 'Compras y montaje'],
    image: 'patio-2',
  },
  {
    slug: 'espacios-de-trabajo',
    title: 'Comercios y espacios de trabajo',
    short: 'Locales, bodegas y oficinas donde la marca se entiende sin leer el cartel.',
    text: 'Observamos cómo se mueve la gente antes de proponer nada. El resultado ordena el recorrido, mejora la acústica y consigue que quien entra quiera quedarse un poco más.',
    includes: ['Estudio de recorridos y usos', 'Licencia de actividad', 'Diseño de mostradores y mobiliario', 'Obra por fases sin cerrar'],
    image: 'telar-1',
  },
  {
    slug: 'direccion-de-obra',
    title: 'Dirección de obra',
    short: 'Visita semanal, decisiones por escrito y un único interlocutor.',
    text: 'Quien ha dibujado el proyecto lo defiende en la obra. Cada semana recibes un parte con fotografías, decisiones tomadas y próximos pasos, para que nunca tengas que preguntar cómo va.',
    includes: ['Visita semanal a la obra', 'Parte ilustrado cada viernes', 'Control de calidad y plazos', 'Libro del edificio'],
    image: 'escalera',
  },
];
