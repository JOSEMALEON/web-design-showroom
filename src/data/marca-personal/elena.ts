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
  { pic: 'caso1', before: 'Cirujana especialista en cirugía mínimamente invasiva, con amplia trayectoria internacional.', after: 'Opero cuando ya no queda otra opción. El resto del tiempo te explico las demás.', name: 'Irene Salvat', job: 'Cirujana que quería hablar fuera del quirófano', start: 'La invitaban a congresos, pero sus charlas solo las entendían otros cirujanos.', goals: 'Llegar a pacientes y a medios sin perder rigor.', plan: 'Una idea central, «operar es la última opción», y tres historias contadas sin términos médicos.', result: 'En el ejemplo, Irene abre una sección mensual en una radio local y prepara su primer libro divulgativo.' },
  { pic: 'caso2', before: 'Soluciones integrales de fabricación en madera con tolerancias de precisión.', after: 'Hago muebles que una arquitecta dibujó y nadie más quiso construir.', name: 'Samuel Obando', job: 'Ingeniero que fundó su propio taller', start: 'Su web hablaba de procesos y tolerancias. Quien encargaba muebles no sabía si estaba en el lugar correcto.', goals: 'Atraer encargos de estudios de arquitectura.', plan: 'Cambiar el catálogo por el relato de cada pieza y enseñar el taller en lugar de la maquinaria.', result: 'En el ejemplo, los estudios empiezan a pedirle que participe desde el diseño, no solo en la fabricación.' },
  { pic: 'caso3', before: 'Exsocia de un despacho de referencia, experta en derecho mercantil.', after: 'Leo los contratos que los artistas firman sin leer.', name: 'Lucía Arce', job: 'Abogada que abría despacho con su nombre', start: 'Venía de una firma grande y todo el mundo la presentaba por su antiguo cargo.', goals: 'Que su nombre se asociara a una especialidad concreta.', plan: 'Un solo tema, los contratos de artistas, y una carta quincenal que lo explica con casos cotidianos.', result: 'En el ejemplo, las consultas que recibe ya llegan con la pregunta adecuada.' },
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

/** Diagnóstico del nivel Premium: cada respuesta suma a uno o dos servicios (w) y, si pesa en el resultado, explica por qué (why). */
export interface Choice { l: string; w: Partial<Record<'marca' | 'comunicacion' | 'posicionamiento' | 'mentoria', number>>; why: string }
export const diagnosis: { q: string; o: Choice[] }[] = [
  { q: '¿Qué pasa cuando alguien te pregunta a qué te dedicas?', o: [
    { l: 'Me enredo y acabo diciendo mi cargo', w: { marca: 3 }, why: 'Te falta una frase propia que puedas decir sin pensar.' },
    { l: 'Lo explico bien, pero nadie lo recuerda', w: { marca: 2, comunicacion: 1 }, why: 'Se te entiende, pero falta algo que se quede.' },
    { l: 'En persona bien. Por escrito, no', w: { posicionamiento: 3 }, why: 'Lo que cuentas en persona todavía no está en tu perfil ni en tu web.' },
    { l: 'Lo tengo claro y funciona', w: { mentoria: 2, comunicacion: 1 }, why: 'El mensaje ya lo tienes. Ahora toca sostenerlo.' } ] },
  { q: '¿Quién te gustaría que te entendiera mejor?', o: [
    { l: 'Clientes que aún no me conocen', w: { posicionamiento: 2, marca: 1 }, why: 'Quien no te conoce te buscará antes de escribirte.' },
    { l: 'Mi equipo o mi empresa', w: { comunicacion: 2, mentoria: 1 }, why: 'Dentro de una empresa, lo que cuenta es cómo lo dices en voz alta.' },
    { l: 'Medios o público de eventos', w: { comunicacion: 3 }, why: 'Un micrófono pide ideas cortas y respuestas preparadas.' },
    { l: 'Gente de mi sector', w: { marca: 1, posicionamiento: 2 }, why: 'Tu sector ya te lee: conviene que siempre lea lo mismo.' } ] },
  { q: '¿Qué tienes por delante?', o: [
    { l: 'Un cambio de etapa', w: { marca: 3 }, why: 'Un cambio de etapa es el mejor momento para decidir qué quieres que se diga de ti.' },
    { l: 'Una charla, una entrevista o una presentación', w: { comunicacion: 4 }, why: 'Tienes una fecha y conviene llegar con ensayos hechos.' },
    { l: 'Nada urgente. Quiero que me encuentren', w: { posicionamiento: 3 }, why: 'Sin prisa se puede ordenar bien todo lo que ya existe sobre ti.' },
    { l: 'Mantener lo que ya he empezado', w: { mentoria: 4 }, why: 'Lo difícil no es empezar, sino no soltar el hilo.' } ] },
  { q: '¿Cómo prefieres trabajar?', o: [
    { l: 'Intenso y corto', w: { comunicacion: 1, marca: 1 }, why: 'Te va un trabajo concentrado, con principio y final.' },
    { l: 'Poco a poco, con revisiones', w: { mentoria: 3 }, why: 'Prefieres avanzar entre encuentros y corregir sobre la marcha.' },
    { l: 'Que me ayudes a escribirlo', w: { posicionamiento: 2 }, why: 'Quieres ver tus textos terminados, no solo consejos.' } ] },
];
/** Primer paso que cada persona puede dar por su cuenta, según el servicio recomendado. */
export const firstStep: Record<string, string> = {
  marca: 'Pregunta a tres personas de confianza qué dirían de ti en una cena. Apunta solo las palabras que se repitan.',
  comunicacion: 'Grábate un minuto contando tu idea. Escúchalo sin imagen y anota dónde dejas de atender.',
  posicionamiento: 'Busca tu nombre y abre los tres primeros resultados. Comprueba si los tres cuentan lo mismo.',
  mentoria: 'Elige un solo tema para el próximo mes y di que no a todo lo que no encaje en él.',
};
