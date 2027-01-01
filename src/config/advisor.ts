/**
 * RECOMENDADOR Y CONFIGURADOR
 * Reglas a la vista: cada respuesta suma puntos (p), explica por qué (why) y puede pedir funciones (f) o servicios (s).
 * De 0 a 3 puntos, Essential; de 4 a 9, Professional; desde 10, Premium. `top` pide Premium si se marcan dos.
 */
export interface Answer { v: string; l: string; p?: number; why?: string; f?: string[]; s?: string[]; top?: 1 }
export interface Question { k: string; q: string; multi?: 1; skip?: 1; o: Answer[] }
export const thresholds = { professional: 4, premium: 10 };
export const steps: { title: string; qs: Question[] }[] = [
  { title: 'Tu negocio', qs: [
    { k: 'sector', q: '¿A qué se dedica tu negocio?', o: [{ v: 'arquitectura', l: 'Arquitectura, reformas o interiorismo' }, { v: 'restaurantes', l: 'Restaurante, bar o cafetería' }, { v: 'inmobiliarias', l: 'Inmobiliaria o alojamientos' }, { v: 'tiendas', l: 'Tienda o venta de productos' }, { v: 'portfolio', l: 'Diseño, desarrollo u otro trabajo creativo' }, { v: 'marca-personal', l: 'Consultoría, formación o marca personal' }, { v: 'otro', l: 'Otra cosa' }] },
    { k: 'presencia', q: '¿Qué tienes ahora mismo?', o: [{ v: 'nada', l: 'Nada todavía' }, { v: 'redes', l: 'Solo redes sociales' }, { v: 'web', l: 'Una web que quiero renovar', s: ['rediseno'] }] },
    { k: 'marca', q: '¿Tienes logotipo e imagen de marca?', o: [{ v: 'si', l: 'Sí, y me gusta' }, { v: 'revisar', l: 'Sí, pero se ha quedado vieja', s: ['identidad'], f: ['identidad'] }, { v: 'no', l: 'No', s: ['identidad'], f: ['identidad', 'logotipo'] }] } ] },
  { title: 'Tus objetivos', qs: [
    { k: 'metas', q: '¿Qué tiene que conseguir la web?', multi: 1, o: [{ v: 'contacto', l: 'Que me escriban o me llamen', f: ['whatsapp'] }, { v: 'buscadores', l: 'Que me encuentren en buscadores', p: 2, why: 'Para posicionarte conviene tener una página propia por cada servicio.', f: ['seo'], s: ['seo'] }, { v: 'vender', l: 'Vender en internet', p: 2, why: 'Vender en internet necesita catálogo, fichas y carrito.', f: ['ecommerce', 'catalogo'], s: ['ecommerce'] }, { v: 'destacar', l: 'Diferenciarme de la competencia', p: 2, why: 'Quieres que la propia web te distinga.' }] },
    { k: 'captar', q: '¿Cómo quieres recibir las solicitudes?', o: [{ v: 'simple', l: 'Un formulario corto o WhatsApp', f: ['whatsapp'] }, { v: 'detalle', l: 'Con preguntas según lo que necesite cada persona', p: 2, why: 'Las solicitudes se adaptan a cada tipo de cliente.', f: ['formularios'] }] },
    { k: 'reservas', q: '¿Necesitas reservas o citas?', o: [{ v: 'no', l: 'No' }, { v: 'si', l: 'Sí, que elijan día y hora', p: 2, why: 'Las reservas piden calendario y turnos.', f: ['reservas'], s: ['reservas'] }] } ] },
  { title: 'El contenido', qs: [
    { k: 'paginas', q: '¿Cuánto tienes que contar?', o: [{ v: 'poco', l: 'Lo esencial, en una página' }, { v: 'medio', l: 'Varias páginas', p: 3, why: 'Tu contenido pide varias páginas bien ordenadas.', f: ['paginas'] }, { v: 'mucho', l: 'Muchas páginas, artículos o proyectos', p: 4, why: 'Con tanto contenido hacen falta filtros, fichas y una buena navegación.', f: ['paginas', 'blog', 'portfolio'] }] },
    { k: 'productos', q: '¿Cuántos productos o servicios enseñarás?', o: [{ v: 'pocos', l: 'Menos de diez' }, { v: 'bastantes', l: 'Entre diez y cincuenta', p: 2, why: 'Con ese catálogo ayudan el buscador y los filtros.', f: ['catalogo'] }, { v: 'muchos', l: 'Más de cincuenta', p: 3, why: 'Un catálogo grande necesita buscador, filtros y fichas.', f: ['catalogo'] }] },
    { k: 'idiomas', q: '¿En cuántos idiomas?', o: [{ v: 'uno', l: 'Uno' }, { v: 'varios', l: 'Dos o más', p: 1, why: 'Varios idiomas multiplican las páginas.', f: ['idiomas'] }] } ] },
  { title: 'La experiencia', qs: [
    { k: 'estilo', q: '¿Cuánto debe parecerse solo a ti?', o: [{ v: 'sobrio', l: 'Con que sea claro y cuidado me vale' }, { v: 'propio', l: 'Quiero un sistema visual propio', p: 2, why: 'Buscas un estilo propio en todas las páginas.', f: ['diseno'] }, { v: 'autor', l: 'Quiero algo que no se haya visto', p: 5, why: 'Pides una dirección artística hecha solo para ti.', f: ['diseno'], top: 1 }] },
    { k: 'interaccion', q: '¿Qué debería poder hacer la gente en tu web?', o: [{ v: 'leer', l: 'Leer, ver fotos y contactar' }, { v: 'explorar', l: 'Buscar, filtrar y guardar', p: 2, why: 'La gente podrá buscar y filtrar por su cuenta.' }, { v: 'jugar', l: 'Configurar, comparar o explorar de forma visual', p: 5, why: 'Las herramientas visuales son lo propio del nivel Premium.', top: 1 }] },
    { k: 'cuidado', q: '¿Quién se ocupará de la web después?', o: [{ v: 'yo', l: 'Yo o mi equipo' }, { v: 'vosotros', l: 'Prefiero que os encarguéis', f: ['mantenimiento'], s: ['mantenimiento'] }] } ] },
];
/** Funciones del configurador. `for` las limita o las destaca por sector; sin él, valen para todos. */
export const features: { id: string; name: string; hint: string; for?: string[] }[] = [
  { id: 'diseno', name: 'Diseño personalizado', hint: 'Composición y estilo propios' },
  { id: 'identidad', name: 'Identidad corporativa', hint: 'Color, tipografía y normas de uso' },
  { id: 'logotipo', name: 'Logotipo', hint: 'Creación o puesta al día' },
  { id: 'paginas', name: 'Páginas adicionales', hint: 'Servicios, equipo, zonas' },
  { id: 'blog', name: 'Blog', hint: 'Artículos y novedades' },
  { id: 'portfolio', name: 'Portfolio', hint: 'Proyectos con su propia ficha', for: ['arquitectura', 'portfolio', 'marca-personal', 'otro'] },
  { id: 'catalogo', name: 'Catálogo', hint: 'Productos, platos o viviendas', for: ['restaurantes', 'inmobiliarias', 'tiendas', 'otro'] },
  { id: 'ecommerce', name: 'Comercio electrónico', hint: 'Carrito, pagos y envíos', for: ['tiendas', 'restaurantes', 'otro'] },
  { id: 'reservas', name: 'Reservas', hint: 'Mesas, alojamientos o recursos', for: ['restaurantes', 'inmobiliarias', 'otro'] },
  { id: 'citas', name: 'Citas', hint: 'Reuniones, visitas o consultas', for: ['arquitectura', 'inmobiliarias', 'tiendas', 'portfolio', 'marca-personal', 'otro'] },
  { id: 'formularios', name: 'Formularios avanzados', hint: 'Preguntas que cambian según la respuesta' },
  { id: 'whatsapp', name: 'WhatsApp', hint: 'Botón con el mensaje preparado' },
  { id: 'idiomas', name: 'Varios idiomas', hint: 'Traducción completa y cambio de idioma' },
  { id: 'seo', name: 'SEO', hint: 'Estrategia y contenidos para buscadores' },
  { id: 'mantenimiento', name: 'Mantenimiento', hint: 'Copias, mejoras y cambios' },
  { id: 'automatizaciones', name: 'Automatizaciones', hint: 'Avisos y datos sin copiar a mano' },
  { id: 'ia', name: 'Inteligencia artificial', hint: 'Asistentes y clasificación de consultas' },
  { id: 'apps', name: 'Aplicación web', hint: 'Área de clientes o herramienta propia' },
  { id: 'otros', name: 'Otra necesidad', hint: 'Cuéntala en el presupuesto' },
];
export const projectKinds = [['web', 'Página web'], ['tienda', 'Tienda online'], ['campana', 'Página para una campaña'], ['app', 'Aplicación web'], ['nose', 'Todavía no lo sé']] as const;
