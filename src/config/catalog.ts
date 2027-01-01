/**
 * LO QUE ENSEÑA CADA DEMOSTRACIÓN
 * Resumen, funciones y tabla comparativa de cada sector. Todo lo que se dice aquí se puede probar en la demo.
 */
import { levels, comparison, type FeatureRow, type LevelId } from './levels';

type Show = Record<LevelId, { summary: string; features: string[] }>;
export type Group = (typeof comparison)[number];
const row = (name: string, essential: FeatureRow['values'][LevelId], professional: FeatureRow['values'][LevelId], premium: FeatureRow['values'][LevelId]): FeatureRow => ({ name, values: { essential, professional, premium } });
const base = comparison.find((g) => g.shared)!;

export const catalog: Record<string, { intro: string; tone: string; levels: Show; comparison: Group[] }> = {
  arquitectura: {
    intro: 'Un estudio que vive de su portfolio. La web tiene que enseñar obra, explicar el método y conseguir la primera reunión.',
    tone: '#1c2f7a',
    levels: Object.fromEntries(levels.map((l) => [l.id, { summary: l.summary, features: l.features }])) as Show,
    comparison,
  },
  restaurantes: {
    intro: 'Un asador junto al mar. Quien entra quiere ver la carta, saber si está abierto y reservar mesa sin llamar.',
    tone: '#7a2e1d',
    levels: {
      essential: { summary: 'Una página que abre el apetito: carta completa, horario, cómo llegar y una solicitud de mesa.', features: ['Carta ordenada por secciones', 'Horario y estado de apertura', 'Solicitud de mesa de prueba', 'Galería y ubicación'] },
      professional: { summary: 'Una web con páginas propias para la carta, cada plato, los eventos y las reservas.', features: ['Buscador de platos y filtro de alérgenos', 'Ficha de cada plato con maridaje', 'Reserva con calendario, turnos y plano de sala', 'Menús y espacios para eventos'] },
      premium: { summary: 'La visita empieza en la pantalla. La carta gira como un plato y el menú se compone al gusto.', features: ['Recorrido por un día de fuego y cocina', 'Platos ilustrados que giran con el gesto', 'Menú degustación que se compone paso a paso', 'Reserva que elige mesa, momento y ocasión'] },
    },
    comparison: [base, { title: 'Carta', rows: [row('Platos', 'Listado por secciones', 'Página propia para cada plato', 'Carta ilustrada e interactiva'), row('Alérgenos', 'Indicados en cada plato', 'Filtro que oculta lo que no puedes tomar', 'Se tienen en cuenta al componer el menú'), row('Menú degustación', false, 'Descrito en la carta', 'Se compone plato a plato')] },
      { title: 'Reservas', rows: [row('Solicitud de mesa', 'Formulario sencillo', 'Calendario, turno y comensales', 'Recorrido personalizado'), row('Elegir mesa', false, 'Plano de sala', 'Plano con el ambiente de cada zona'), row('Eventos y grupos', false, 'Página con espacios y solicitud', 'Ocasión incluida en la reserva')] },
      { title: 'Experiencia', rows: [row('Páginas', 'Una', 'Carta, platos, casa, eventos y reservas', 'Relato, degustación y reserva'), row('Animaciones', 'Al cargar', 'Entre páginas y al filtrar', 'Ligadas al gesto y al desplazamiento'), row('Recomendaciones', false, 'Maridaje en cada plato', 'Menú según tus respuestas')] }],
  },
  inmobiliarias: {
    intro: 'Una firma con pocas viviendas y bien elegidas. La web tiene que ayudar a encontrar casa y a pedir visita.',
    tone: '#4a2c3c',
    levels: {
      essential: { summary: 'Las viviendas disponibles en una sola página, con fotografía grande, datos claros y petición de información.', features: ['Catálogo con fotos y datos principales', 'Servicios de la firma', 'Petición de información por vivienda', 'Contacto siempre a mano'] },
      professional: { summary: 'Un portal propio con buscador, filtros y una página completa para cada vivienda.', features: ['Búsqueda por zona, tipo, precio, superficie y dormitorios', 'Ficha y galería de cada vivienda', 'Favoritas guardadas en el navegador', 'Solicitud de visita con día y franja'] },
      premium: { summary: 'Buscar casa como quien hojea una revista que responde: mapa, planos, paseos y afinidad.', features: ['Mapa propio con precios y filtros', 'Recomendador que ordena por afinidad', 'Plano interactivo conectado con las fotos', 'Paseo fotográfico que se arrastra', 'Comparador de hasta tres viviendas'] },
    },
    comparison: [base, { title: 'Encontrar vivienda', rows: [row('Catálogo', 'Lista en la portada', 'Página con filtros y orden', 'Mapa y lista conectados'), row('Búsqueda', false, 'Seis filtros combinables', 'Filtros en vivo sobre el mapa'), row('Recomendaciones', false, 'Viviendas parecidas', 'Orden por afinidad con tus preferencias'), row('Comparador', false, false, 'Hasta tres viviendas lado a lado')] },
      { title: 'Conocer la vivienda', rows: [row('Ficha', 'Resumen', 'Página propia con galería', 'Presentación editorial'), row('Planos', false, false, 'Estancias que se tocan y llevan a su foto'), row('Paseo fotográfico', false, false, 'Se arrastra. No es una visita de 360 grados'), row('Favoritas', false, true, 'Selección para comparar')] },
      { title: 'Contactar', rows: [row('Visitas', 'Petición de información', 'Día y franja en cada ficha', 'Cuatro pasos, en persona o por videollamada')] }],
  },
  tiendas: {
    intro: 'Muebles y objetos para casa. La web tiene que enseñar bien cada pieza y llevar sin dudas hasta el pedido.',
    tone: '#2d5266',
    levels: {
      essential: { summary: 'Una tienda pequeña y completa: catálogo por categorías, fichas, carrito y resumen del pedido.', features: ['Catálogo con categorías', 'Ficha de cada producto', 'Carrito con cantidades', 'Compra simulada en un paso'] },
      professional: { summary: 'Una tienda preparada para crecer, con buscador, variantes y una compra guiada por pasos.', features: ['Buscador, filtros y orden', 'Variantes que cambian la foto y el precio', 'Favoritos y carrito que se conservan', 'Códigos promocionales de prueba', 'Compra simulada en tres pasos'] },
      premium: { summary: 'Escaparate y probador a la vez: eliges la tela de una butaca y toda la portada cambia con ella.', features: ['Butaca configurable en tela, madera y extras', 'Escenas con productos que se tocan', 'Colecciones editoriales', 'Comparador y recomendador de piezas', 'Carrito lateral con sugerencias'] },
    },
    comparison: [base, { title: 'Catálogo', rows: [row('Productos', 'Categorías', 'Buscador, filtros y orden', 'Estantes y colecciones editoriales'), row('Ficha de producto', 'Foto, precio y cuidado', 'Variantes, medidas y relacionados', 'Fotografía ampliable y escena real'), row('Variantes', false, 'Tamaño, color y madera', 'Tamaño, color, madera y configurador'), row('Comparador', false, false, 'Hasta tres piezas'), row('Configurador visual', false, false, 'La fotografía cambia con cada acabado')] },
      { title: 'Compra', rows: [row('Carrito', 'Mientras la pestaña esté abierta', 'Se conserva al volver', 'Panel lateral con sugerencias'), row('Favoritos', false, true, 'Selección para comparar'), row('Códigos promocionales', false, true, false), row('Proceso de compra', 'Un paso, simulado', 'Tres pasos, simulados', 'Tres pasos con envoltorio y nota, simulados')] }],
  },
};
export const DEMOS = Object.keys(catalog).flatMap((s) => levels.map((l) => `${s}/${l.id}`));
