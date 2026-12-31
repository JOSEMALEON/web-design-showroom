import type { ImageKey } from './images';

/** Testimonios inventados: la interfaz siempre los identifica como demostrativos. */
export const testimonials = [
  { quote: 'Pensábamos que necesitábamos más metros. Nos enseñaron que lo que faltaba era luz, y la casa creció sin tocar una pared exterior.', author: 'Cliente ficticia', project: 'Ático Levante' },
  { quote: 'El parte de los viernes nos quitó todas las dudas. Sabíamos qué se había hecho, qué venía después y quién lo decidía.', author: 'Cliente ficticio', project: 'Nave Telar' },
  { quote: 'Vinieron a ver el solar cuatro veces, a cuatro horas distintas. Ahí supimos que iban en serio.', author: 'Familia ficticia', project: 'Casa Albariza' },
];

export const process = [
  { title: 'Un día en el lugar', time: 'Semana 1', text: 'Visitamos el terreno o la vivienda y medimos la luz de la mañana a la noche. Nos llevamos planos, fotos y vuestras costumbres.' },
  { title: 'Maqueta y croquis', time: 'Semanas 2 a 6', text: 'Presentamos una idea en maqueta. Se gira, se abre y se corrige con las manos hasta que la reconocéis como vuestra.' },
  { title: 'Proyecto', time: 'Meses 2 a 5', text: 'Dibujamos cada encuentro, medimos cada partida y tramitamos las licencias.' },
  { title: 'Obra', time: 'Según alcance', text: 'Visita semanal, parte ilustrado cada viernes y una sola persona al teléfono.' },
  { title: 'Un año después', time: 'Primer aniversario', text: 'Volvemos con las cuatro estaciones vividas para ajustar lo que haga falta.' },
];

export const faqs = [
  { q: '¿Cuánto tarda una reforma integral?', a: 'Una vivienda de unos cien metros suele necesitar entre dos y tres meses de proyecto y de cinco a nueve de obra. En la primera visita damos un calendario ajustado al caso.' },
  { q: '¿Trabajáis fuera de vuestra zona?', a: 'Sí. Para obras lejanas contamos con dirección local y mantenemos la visita quincenal de nuestro equipo.' },
  { q: '¿Podemos encargar solo el interiorismo?', a: 'Sí, y también solo la distribución o el proyecto de iluminación. Lo importante es entrar antes de que empiece la obra.' },
  { q: '¿Quién gestiona las licencias?', a: 'Nosotros. Preparamos la documentación, la presentamos y respondemos a los requerimientos hasta que se conceden.' },
  { q: '¿Qué pasa si algo cambia durante la obra?', a: 'Se explica, se valora y se firma antes de ejecutarlo. Ningún cambio aparece por sorpresa en la última factura.' },
];

export interface Post {
  slug: string;
  title: string;
  date: string;
  minutes: number;
  topic: string;
  excerpt: string;
  image: ImageKey;
  sections: { heading?: string; paragraphs: string[] }[];
}

export const posts: Post[] = [
  {
    slug: 'orientar-una-casa',
    title: 'Cómo orientar una casa antes de dibujarla',
    date: '2025-10-14',
    minutes: 4,
    topic: 'Luz',
    excerpt: 'El sur no siempre es la respuesta. Qué mirar en un terreno durante un solo día para acertar con cada estancia.',
    image: 'albariza-mediodia',
    sections: [
      { paragraphs: ['La orientación es la única decisión de una casa que no se puede corregir después. Se cambian los suelos, la cocina y hasta las ventanas, pero el sol seguirá saliendo por el mismo sitio.', 'Por eso, antes de dibujar, pasamos un día completo en el terreno. No hace falta instrumental sofisticado: una brújula, una libreta y paciencia.'] },
      { heading: 'La mañana es para dormitorios y cocina', paragraphs: ['El sol del este es suave y dura poco. Despierta sin calentar en exceso, así que funciona bien en dormitorios y en la mesa del desayuno. En verano se retira antes de que apriete el calor.'] },
      { heading: 'El sur se regula, el oeste se evita', paragraphs: ['Al sur, un vuelo bien calculado deja fuera el sol alto de julio y deja entrar el bajo de enero. Es geometría, no tecnología.', 'El oeste es más difícil: el sol de la tarde entra casi horizontal y ningún alero lo detiene. Ahí preferimos muros gruesos, huecos pequeños o una hilera de árboles.'] },
      { heading: 'El norte es una buena noticia', paragraphs: ['La luz del norte no se mueve. Es la que buscan los talleres de pintura y la mejor para trabajar en casa sin reflejos en la pantalla.'] },
    ],
  },
  {
    slug: 'revoco-de-cal',
    title: 'Por qué seguimos usando cal en las paredes',
    date: '2025-06-03',
    minutes: 3,
    topic: 'Materiales',
    excerpt: 'Transpira, desinfecta y envejece con dignidad. Lo que conviene saber antes de elegir un revoco de cal.',
    image: 'escalera',
    sections: [
      { paragraphs: ['La cal acompaña a la arquitectura mediterránea desde hace siglos por razones muy prácticas. Deja pasar el vapor de agua, dificulta la aparición de moho y refleja la luz de una forma que ninguna pintura plástica consigue.'] },
      { heading: 'Lo que ofrece', paragraphs: ['Un muro encalado regula la humedad: la absorbe cuando sobra y la devuelve cuando falta. Además, las pequeñas fisuras se cierran solas con el tiempo, porque el material sigue reaccionando con el aire.'] },
      { heading: 'Lo que exige', paragraphs: ['Necesita manos expertas y tiempo. Se aplica en capas finas, sobre un soporte adecuado y sin prisas entre una y otra. También hay que aceptar que tendrá matices: si buscas un blanco perfectamente uniforme, no es tu material.'] },
    ],
  },
  {
    slug: 'reformar-sin-sorpresas',
    title: 'Cinco preguntas para reformar sin sorpresas',
    date: '2025-03-20',
    minutes: 5,
    topic: 'Reforma',
    excerpt: 'Lo que deberías tener claro antes de tirar el primer tabique, contado desde el lado de quien dirige la obra.',
    image: 'atico-antes',
    sections: [
      { paragraphs: ['Casi todos los disgustos de una reforma nacen antes de empezarla. Estas son las preguntas que hacemos en la primera visita.'] },
      { heading: '¿Qué funciona hoy?', paragraphs: ['Es tentador empezar de cero, pero una buena ventana o un suelo antiguo en buen estado valen más de lo que parece. Haz primero la lista de lo que se queda.'] },
      { heading: '¿Dónde están las bajantes?', paragraphs: ['Mover una cocina o un baño es posible, pero la distancia a las bajantes decide cómo. Conocerlo pronto evita rediseñar a mitad de camino.'] },
      { heading: '¿Quién decide?', paragraphs: ['Durante la obra aparecen decisiones casi a diario. Acordad quién responde y en cuánto tiempo. Una duda de tres días puede parar a cuatro oficios.'] },
      { heading: '¿Dónde viviréis mientras tanto?', paragraphs: ['Reformar por fases con la familia dentro se puede hacer, aunque alarga el calendario. Conviene decidirlo al principio, porque cambia todo el orden de los trabajos.'] },
      { heading: '¿Qué margen tenéis?', paragraphs: ['Los edificios guardan secretos. Reservar una parte para imprevistos no es pesimismo: es la diferencia entre resolver y discutir.'] },
    ],
  },
];
