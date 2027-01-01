/** Daniel Vega es un personaje de ficción: su trayectoria, sus estudios y sus clientes están inventados para la demostración. */
export const company = { name: 'Daniel Vega' };
export const person = {
  name: 'Daniel Vega',
  role: 'Desarrollador de software y diseñador de experiencias digitales',
  value: 'Diseño y programo herramientas que se entienden al tocarlas.',
  email: 'daniel@danielvega.example',
  city: 'Valencia',
  available: 'Con hueco para un proyecto nuevo este trimestre',
};
export const demoNotice = 'Daniel Vega es un personaje ficticio. Su trayectoria, sus proyectos y sus datos de contacto se han creado para esta demostración.';
export const bio = [
  'Aprendí a programar para arreglar el horario de los autobuses de mi barrio, que siempre estaba mal. Desde entonces trabajo igual: busco a quien sufre el problema, me siento a su lado y pruebo cosas hasta que deja de sufrirlo.',
  'Diseño y desarrollo a la vez. No entrego pantallas para que otra persona las construya, así que nada de lo que dibujo es imposible ni se pierde por el camino.',
];
export const philosophy = 'Si hace falta explicarlo, todavía no está terminado.';
export const strengths = [
  ['Prototipos el primer día', 'Prefiero una versión fea que funcione a una presentación bonita.'],
  ['Una sola persona', 'Quien habla contigo es quien diseña, programa y publica.'],
  ['Para todo el mundo', 'Teclado, lector de pantalla y móviles lentos entran en el plan desde el principio.'],
] as const;
export const interests = ['Interfaces táctiles', 'Datos en tiempo real', 'Accesibilidad', 'Sonido en la web', 'Mapas', 'Tipografía variable'];

/** Recorrido: años con decimales para dibujar cada tramo en su sitio. */
export const from = 2012, to = 2027;
export interface Stage { id: string; kind: 'Trabajo' | 'Formación' | 'Certificado de ejemplo'; title: string; place: string; years: string; a: number; b: number; text: string; did?: string[] }
export const stages: Stage[] = [
  { id: 'propio', kind: 'Trabajo', title: 'Desarrollador y diseñador independiente', place: 'Por cuenta propia', years: 'Desde 2022', a: 2022, b: 2027, text: 'Trabajo directamente con ayuntamientos, talleres y equipos pequeños que necesitan una herramienta a su medida.', did: ['Seis proyectos propios, del primer boceto a la publicación', 'Pruebas con personas usuarias en cada entrega', 'Documentación para que otro equipo pueda continuar'] },
  { id: 'nube', kind: 'Certificado de ejemplo', title: 'Arquitectura de servicios en la nube', place: 'Instituto Cúmulo, entidad ficticia', years: '2023', a: 2023, b: 2023.5, text: 'Diseño de servicios que aguantan caídas y picos de uso. Certificado inventado para la demostración.' },
  { id: 'reticula', kind: 'Trabajo', title: 'Desarrollador de interfaces sénior', place: 'Retícula Estudio, empresa ficticia', years: 'De 2019 a 2022', a: 2019, b: 2022, text: 'Responsable de la parte visible de los productos, desde el sistema de componentes hasta la animación.', did: ['Sistema de componentes compartido por cuatro productos', 'Revisión de accesibilidad antes de cada publicación', 'Mentoría de dos personas recién incorporadas'] },
  { id: 'acceso', kind: 'Certificado de ejemplo', title: 'Accesibilidad web avanzada', place: 'Escuela Umbral Digital, entidad ficticia', years: '2021', a: 2021, b: 2021.5, text: 'Evaluación con lectores de pantalla y corrección de interfaces complejas. Certificado inventado para la demostración.' },
  { id: 'interaccion', kind: 'Formación', title: 'Posgrado en diseño de interacción', place: 'Escuela Taller del Turia, centro ficticio', years: 'De 2017 a 2018', a: 2017, b: 2018.5, text: 'Prototipado, investigación con personas y diseño de objetos conectados. Proyecto final sobre relojes para quien no ve bien.' },
  { id: 'nomada', kind: 'Trabajo', title: 'Desarrollador web', place: 'Nómada Datos, empresa ficticia', years: 'De 2016 a 2019', a: 2016, b: 2019, text: 'Paneles para seguir flotas de reparto en tiempo real. Aquí aprendí que un mapa sin contexto no ayuda a nadie.', did: ['Servicio de posiciones en tiempo real', 'Panel de control para pantallas grandes', 'Paso de un código antiguo a TypeScript'] },
  { id: 'grado', kind: 'Formación', title: 'Grado en Ingeniería Informática', place: 'Universidad de Levante, centro ficticio', years: 'De 2012 a 2016', a: 2012, b: 2016, text: 'Especialidad en sistemas interactivos. Trabajo final sobre horarios de transporte que se corrigen solos.' },
];

export const skillGroups: { title: string; items: [name: string, use: string][] }[] = [
  { title: 'Lenguajes', items: [['TypeScript', 'Todo lo que tiene más de una pantalla. Me avisa antes que el cliente.'], ['Python', 'Limpiar datos, automatizar tareas y servicios sencillos.'], ['CSS', 'Composición, animación y temas sin cargar nada extra.'], ['Go', 'Servicios que vigilan o reciben muchas conexiones a la vez.']] },
  { title: 'Frameworks', items: [['Astro', 'Webs de contenido que tienen que cargar al instante.'], ['React', 'Aplicaciones con mucho estado y varias personas trabajando.'], ['Svelte', 'Interfaces pequeñas y muy animadas.'], ['FastAPI', 'Conectar una interfaz con sus datos sin complicaciones.']] },
  { title: 'Herramientas', items: [['SVG', 'Mapas, gráficos y piezas que se tocan.'], ['Canvas', 'Dibujar miles de elementos sin que se note.'], ['Web Audio', 'Sonido preciso, sin archivos.'], ['Service Workers', 'Que la herramienta funcione sin cobertura.'], ['Playwright', 'Probar en cada cambio lo que haría una persona.'], ['Docker', 'Que funcione igual en mi mesa y en el servidor.']] },
  { title: 'Bases de datos', items: [['PostgreSQL', 'Mi opción por defecto para casi todo.'], ['PostGIS', 'Distancias, recorridos y zonas.'], ['SQLite', 'Datos dentro del propio dispositivo.'], ['Redis', 'Lo que cambia cada segundo.']] },
];
export const soft = [
  ['Preguntar antes de proponer', 'Cada proyecto empieza con una jornada junto a quien va a usarlo.'],
  ['Explicar sin jerga', 'Envío cada semana un vídeo corto con lo nuevo y lo que falta.'],
  ['Decir que no', 'Si una función estorba, lo digo con un prototipo delante.'],
  ['Dejarlo en buenas manos', 'Entrego el código documentado y una sesión para quien lo herede.'],
] as const;
