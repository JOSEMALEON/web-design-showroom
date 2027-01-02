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
      professional: { summary: 'Una web con páginas propias para la carta, cada plato, los eventos y las reservas.', features: ['Buscador de platos y filtro de alérgenos', 'Ficha de cada plato con su fuego y su aceite', 'Reserva con día, turno y comensales', 'Espacios para celebraciones'] },
      premium: { summary: 'La visita empieza en la pantalla. La carta gira como un plato y el menú se compone al gusto.', features: ['Recorrido por un día de fuego y cocina', 'Platos que giran con el gesto', 'Menú degustación a medida, con dieta, alérgenos y maridaje', 'Reserva que señala la mesa en el plano'] },
    },
    comparison: [base, { title: 'Carta', rows: [row('Platos', 'Listado por secciones', 'Página propia para cada plato', 'Mesa interactiva que gira'), row('Alérgenos', false, 'Filtro que oculta lo que no puedes tomar', 'Se tienen en cuenta al componer el menú'), row('Menú degustación', false, false, 'Se compone según tus respuestas')] },
      { title: 'Reservas', rows: [row('Solicitud de mesa', 'Formulario sencillo', 'Día, turno y comensales', 'Cinco pasos guiados'), row('Elegir mesa', false, false, 'Plano con tres zonas'), row('Eventos y grupos', false, 'Página con espacios y solicitud', 'Se indica al reservar')] },
      { title: 'Experiencia', rows: [row('Páginas', 'Una', 'Carta, platos, casa, eventos y reservas', 'Relato, degustación y reserva'), row('Animaciones', 'Al cargar', 'Entre páginas y al filtrar', 'Ligadas al gesto y al desplazamiento'), row('Recomendaciones', false, false, 'Menú y maridaje a medida')] }],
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
  portfolio: {
    intro: 'Una persona que vive de su trabajo y necesita enseñarlo. La web tiene que demostrar lo que sabe hacer, no solo contarlo.',
    tone: '#0b4357',
    levels: {
      essential: { summary: 'Una página a dos mitades: el retrato siempre a la vista y, al lado, lo justo para decidir si escribirle.', features: ['Presentación, biografía y retrato', 'Tres proyectos con imagen ampliable', 'Herramientas, experiencia y estudios resumidos', 'Currículum en PDF, en español y en inglés', 'Formulario validado y correo para copiar'] },
      professional: { summary: 'Un portfolio por páginas, con seis casos de estudio que cuentan el problema, el proceso y lo aprendido.', features: ['Seis casos de estudio con página propia y galería', 'Filtros por tipo de proyecto y tecnología', 'Línea temporal con empleos, estudios y certificados', 'Tabla que cruza herramientas y proyectos', 'Modo claro y oscuro', 'Formulario que cambia según el encargo'] },
      premium: { summary: 'Un portfolio que se toca: seis proyectos con una pieza que funciona dentro, buscador con consola y un nombre que reacciona al dedo.', features: ['Seis proyectos con demostración interactiva dentro', 'Buscador global que también es una consola de órdenes', 'Recorrido profesional que se despliega', 'Habilidades conectadas con los proyectos donde se usan', 'La imagen continúa de una página a otra', 'Modo claro y oscuro'] },
    },
    comparison: [base, { title: 'Proyectos', rows: [row('Cantidad', 'Tres, en la misma página', 'Seis, cada uno con su página', 'Seis, cada uno con su página'), row('Presentación', 'Imagen ampliable y resumen', 'Caso de estudio con proceso y galería', 'Pieza interactiva que se prueba'), row('Filtros', false, 'Por tipo y tecnología', 'Por tipo y tecnología'), row('Buscador', false, false, 'Proyectos, herramientas y etapas, con órdenes escritas')] },
      { title: 'Sobre la persona', rows: [row('Trayectoria', 'Lista breve', 'Línea temporal con filtros', 'Gráfico de etapas que se despliegan'), row('Habilidades', 'Lista por grupos', 'Tabla que cruza herramientas y proyectos', 'Palabras que se ensanchan según su uso'), row('Currículum', 'PDF', 'PDF', 'PDF y versión en página')] },
      { title: 'Experiencia', rows: [row('Páginas', 'Una', 'Inicio, proyectos, casos, trayectoria y contacto', 'Inicio, proyectos y currículum'), row('Modo claro y oscuro', false, true, true), row('Animaciones', 'Una, al cargar', 'Entre páginas y al filtrar', 'Letra que reacciona al dedo e imagen que continúa'), row('Formulario', 'Contacto directo', 'Cambia según el encargo', 'Contacto directo')] }],
  },
  'marca-personal': {
    intro: 'Una profesional que vende confianza. La web tiene que presentarla, explicar su método y conseguir la primera consulta.',
    tone: '#4a342a',
    levels: {
      essential: { summary: 'Una carta de presentación: retrato, historia, servicios y una forma sencilla de escribirle.', features: ['Presentación escrita como una carta', 'Cuatro servicios explicados en una frase', 'Formulario validado', 'Mensaje de WhatsApp preparado y editable', 'Retrato siempre a la vista en pantallas grandes'] },
      professional: { summary: 'Una página editorial que convierte: servicios a fondo, un método que se ve funcionar sobre un texto y agenda para reservar.', features: ['Agenda de prueba con día, hora y confirmación', 'Método explicado corrigiendo un texto en cinco fases', 'Casos y testimonios ilustrativos', 'Cada servicio abre la agenda con su tema elegido', 'Preguntas frecuentes desplegables', 'Datos estructurados para servicios profesionales'] },
      premium: { summary: 'La visita empieza trabajando: escribes cómo te presentas, la web te corrige a lápiz y termina recomendándote por dónde empezar.', features: ['Corrector que marca las frases hechas de tu presentación', 'Diagnóstico de cuatro preguntas con servicio recomendado', 'Casos que enseñan el antes y el después', 'Relato fotográfico ligado al desplazamiento', 'Reserva por pasos con zona horaria y archivo para tu calendario', 'Todo lo que respondes llega resumido a la cita'] },
    },
    comparison: [base, { title: 'Presentación', rows: [row('Estilo', 'Carta en una columna', 'Página editorial con fotografía', 'Blanco y negro corregido a lápiz azul'), row('Servicios', 'Una frase cada uno', 'Qué incluye y para quién es', 'Ordenados según tu diagnóstico'), row('Casos', false, 'Tres fichas ilustrativas', 'Antes y después que se recorre'), row('Testimonios y preguntas', false, true, true), row('Método', false, 'Cinco fases sobre un texto', 'Cinco fases a toda pantalla')] },
      { title: 'Captación', rows: [row('Formulario y WhatsApp', true, true, 'Con tu diagnóstico ya escrito'), row('Agenda', false, 'Día, hora y tema', 'Por pasos, con zona horaria y calendario'), row('Diagnóstico', false, false, 'Cuatro preguntas y un servicio recomendado'), row('Corrector de textos', false, false, 'Marca las frases hechas al momento')] },
      { title: 'Experiencia', rows: [row('Navegación', 'Enlaces a cada sección', 'Barra que se esconde al bajar', 'Hilo de tres pasos que recuerda por dónde vas'), row('Animaciones', 'Una, al cargar', 'Al cambiar de fase y al reservar', 'Trazos de lápiz y escenas ligadas al desplazamiento')] }],
  },
};
