/** Elena Martín es un personaje de ficción. Los casos y los testimonios son ejemplos ilustrativos, sin cifras. */
export const company = { name: 'Elena Martín' };
export const elena = { name: 'Elena Martín', role: 'Consultora de estrategia, comunicación y marca personal', email: 'hola@elenamartin.example', phone: '000 000 000', city: 'Madrid y videollamada' };
export const demoNotice = 'Elena Martín es un personaje ficticio. Sus clientes, casos y testimonios se han creado para esta demostración.';
export const story = [
  'Fui redactora de discursos durante años. Escribía para que otras personas brillaran en un escenario y volvía a casa con la sensación de que, al bajar, nadie sabía explicar a qué se dedicaban.',
  'Un día dejé de escribir por ellas y empecé a preguntarles. Resultó que casi todo el mundo tiene una historia clara. Lo que falta es alguien que la separe de las frases hechas.',
];
export const values = [
  ['Verdad', 'No publicamos nada que no puedas sostener en una conversación.'],
  ['Calma', 'Una marca personal se construye con constancia, no con ruido.'],
  ['Discreción', 'Lo que me cuentas para entenderte se queda entre tú y yo.'],
] as const;
export const differences = [
  ['No escribo por ti.', 'Trabajamos los textos hasta que suenan a tu voz, y aprendes a hacerlo sin mí.'],
  ['No te pido que estés en todas partes.', 'Elegimos uno o dos lugares donde te lea quien te importa.'],
  ['No trabajo con plantillas.', 'Cada encargo empieza con una conversación larga y una hoja en blanco.'],
] as const;
export interface Service { id: string; name: string; text: string; gains: string[]; who: string; cta: string }
export const services: Service[] = [
  { id: 'marca', name: 'Estrategia de marca personal', text: 'Definimos qué quieres que se diga de ti cuando no estás y un plan sencillo para conseguirlo.', gains: ['Un mensaje propio, en una frase', 'Plan de presencia para los próximos meses', 'Guía de tono con ejemplos tuyos'], who: 'Profesionales que cambian de etapa o lanzan un proyecto con su nombre.', cta: 'Quiero definir mi marca' },
  { id: 'comunicacion', name: 'Consultoría de comunicación', text: 'Preparamos esa charla, esa entrevista o esa presentación en la que te juegas mucho.', gains: ['Estructura clara para tus ideas', 'Ensayos con comentarios sinceros', 'Respuestas a las preguntas difíciles'], who: 'Directivas, portavoces y equipos que hablan en público.', cta: 'Quiero preparar una intervención' },
  { id: 'posicionamiento', name: 'Posicionamiento profesional', text: 'Ordenamos tu perfil, tu web y lo que publicas para que cuenten lo mismo.', gains: ['Revisión de todo lo que ya existe', 'Perfil y biografía reescritos contigo', 'Temas propios de los que hablar'], who: 'Especialistas con mucha experiencia y poca visibilidad.', cta: 'Quiero que me encuentren' },
  { id: 'mentoria', name: 'Mentoría individual', text: 'Un acompañamiento periódico para decidir con criterio y no perder el hilo.', gains: ['Sesiones con agenda previa', 'Revisión de textos entre encuentros', 'Alguien que te diga la verdad'], who: 'Quien ya tiene una estrategia y quiere sostenerla en el tiempo.', cta: 'Quiero acompañamiento' },
];
export const method = [
  { id: 'diagnostico', name: 'Diagnóstico', text: 'Leo todo lo que hay sobre ti y hablo contigo. Señalo lo que podría decir cualquiera.', note: 'Esto vale para mil personas más.' },
  { id: 'objetivos', name: 'Definición de objetivos', text: 'Decidimos quién tiene que entenderte y qué debería hacer después.', note: '¿Para quién? Empresas familiares que no entienden sus cuentas.' },
  { id: 'estrategia', name: 'Diseño de estrategia', text: 'Quitamos lo que sobra y elegimos la idea que solo puedes contar tú.', note: 'Nos quedamos con los veinte años. Lo demás, fuera.' },
  { id: 'implementacion', name: 'Implementación', text: 'Reescribimos tu historia y la llevamos a tu perfil, tu web y tus presentaciones.', note: 'Ahora se entiende y se recuerda.' },
  { id: 'seguimiento', name: 'Seguimiento', text: 'Volvemos sobre el texto pasados unos meses y lo ajustamos a lo que ha ocurrido.', note: 'Añadimos lo nuevo sin perder el hilo.' },
];
export const cases = [
  { pic: 'caso1', name: 'Irene Salvat', job: 'Cirujana que quería hablar fuera del quirófano', start: 'La invitaban a congresos, pero sus charlas solo las entendían otros cirujanos.', goals: 'Llegar a pacientes y a medios sin perder rigor.', plan: 'Una idea central, «operar es la última opción», y tres historias contadas sin términos médicos.', result: 'En el ejemplo, Irene abre una sección mensual en una radio local y prepara su primer libro divulgativo.' },
  { pic: 'caso2', name: 'Samuel Obando', job: 'Ingeniero que fundó su propio taller', start: 'Su web hablaba de procesos y tolerancias. Quien encargaba muebles no sabía si estaba en el lugar correcto.', goals: 'Atraer encargos de estudios de arquitectura.', plan: 'Cambiar el catálogo por el relato de cada pieza y enseñar el taller en lugar de la maquinaria.', result: 'En el ejemplo, los estudios empiezan a pedirle que participe desde el diseño, no solo en la fabricación.' },
  { pic: 'caso3', name: 'Lucía Arce', job: 'Abogada que abría despacho con su nombre', start: 'Venía de una firma grande y todo el mundo la presentaba por su antiguo cargo.', goals: 'Que su nombre se asociara a una especialidad concreta.', plan: 'Un solo tema, los contratos de artistas, y una carta quincenal que lo explica con casos cotidianos.', result: 'En el ejemplo, las consultas que recibe ya llegan con la pregunta adecuada.' },
];
export const quotes = [
  ['Llegué con doce páginas sobre mí y me fui con una frase. Es la única que la gente repite.', 'Nuria, arquitecta'],
  ['Me hizo tres preguntas incómodas en la primera hora. Las tres respuestas están hoy en mi web.', 'Tomás, chef'],
  ['Por primera vez, lo que digo en una entrevista y lo que digo en una cena es lo mismo.', 'Aitana, directora de una fundación'],
] as const;
export const faqs = [
  ['¿Cómo es la primera consulta?', 'Dura unos cuarenta minutos, en persona o por videollamada. Me cuentas en qué punto estás y te digo con franqueza si puedo ayudarte y cómo.'],
  ['¿Tengo que estar en redes sociales?', 'No. Hay marcas personales muy sólidas que viven en un boletín, en conferencias o en el boca a boca. Elegimos según tu público.'],
  ['¿Cuánto tarda en notarse?', 'El mensaje cambia en pocas semanas. Que otras personas lo repitan depende de la constancia y de tu sector, así que no prometo plazos.'],
  ['¿Escribes tú mis publicaciones?', 'Las trabajamos mano a mano al principio y después las reviso. El objetivo es que dejes de necesitarme para eso.'],
  ['¿Trabajas con empresas?', 'Sí, cuando hay personas concretas que hablan en su nombre: fundadores, portavoces o equipos directivos.'],
] as const;
