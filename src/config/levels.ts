/** NIVELES COMERCIALES. Textos, características y tabla comparativa del showroom. */
export type LevelId = 'essential' | 'professional' | 'premium';

export interface Level {
  id: LevelId;
  name: string;
  audience: string;
  summary: string;
  features: string[];
}

export const levels: Level[] = [
  {
    id: 'essential',
    name: 'Essential',
    audience: 'Autónomos, pequeños negocios y empresas que abren su web',
    summary:
      'Una página bien resuelta que explica quién eres, qué haces y cómo contactar contigo. Carga al instante y se entiende a la primera.',
    features: [
      'Una sola página con navegación por secciones',
      'Galería de proyectos ampliable',
      'Formulario y botón de WhatsApp',
      'Animación discreta al cargar',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    audience: 'Empresas que quieren atraer clientes desde su web',
    summary:
      'Una web con páginas propias para cada servicio, proyecto y artículo. Más puertas de entrada desde los buscadores y más motivos para pedir una cita.',
    features: [
      'Más de quince páginas conectadas entre sí',
      'Portfolio con filtros y fichas de proyecto',
      'Diario con artículos y preguntas frecuentes',
      'Formulario que se adapta a cada consulta',
      'Transiciones y aparición al desplazarse',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    audience: 'Marcas que compiten por la experiencia',
    summary:
      'Una pieza de autor. La web cuenta un día entero dentro de una casa: la luz cambia mientras avanzas y el visitante acaba diseñando la suya.',
    features: [
      'Dirección artística exclusiva y narración visual',
      'Maqueta 3D con sol y sombras reales',
      'Configurador que construye la casa en directo',
      'Obras inmersivas con comparador de antes y después',
      'Transiciones continuas entre páginas',
    ],
  },
];

/** true = incluido; false = no incluido; texto = matiz de cada nivel. */
type Cell = boolean | string;
export interface FeatureRow {
  name: string;
  values: Record<LevelId, Cell>;
}
const all = (text: Cell): Record<LevelId, Cell> => ({ essential: text, professional: text, premium: text });
const row = (name: string, essential: Cell, professional: Cell, premium: Cell): FeatureRow => ({
  name,
  values: { essential, professional, premium },
});

export const comparison: { title: string; note?: string; shared?: boolean; rows: FeatureRow[] }[] = [
  {
    title: 'Calidad de base',
    note: 'Igual en los tres niveles',
    shared: true,
    rows: [
      { name: 'Diseño responsive', values: all(true) },
      { name: 'Accesibilidad', values: all('Objetivo WCAG 2.2 AA') },
      { name: 'Seguridad', values: all('HTTPS y código sin claves expuestas') },
      { name: 'Rendimiento', values: all('Carga optimizada') },
      { name: 'SEO técnico', values: all(true) },
    ],
  },
  {
    title: 'Diseño y contenido',
    rows: [
      row('Personalización visual', 'Tu marca sobre una composición sobria', 'Sistema visual propio', 'Dirección artística exclusiva'),
      row('Páginas', 'Una página con secciones', 'Inicio, empresa, servicios, proyectos, diario y contacto', 'Recorrido narrativo, obras y encargo'),
      row('Portfolio', 'Galería ampliable', 'Filtros y ficha por proyecto', 'Obras inmersivas con detalles explorables'),
      row('Blog', false, 'Diario con artículos', 'Opcional, según la estrategia'),
      row('Estrategia SEO', 'Página principal optimizada', 'Página propia para cada servicio, proyecto y artículo', 'Página propia para cada obra'),
      row('Storytelling visual', false, 'Proyectos explicados paso a paso', 'Un relato que guía toda la web'),
    ],
  },
  {
    title: 'Interacción',
    rows: [
      row('Formularios', 'Contacto directo', 'Consulta que se adapta a cada servicio', 'Encargo en varios pasos con resumen'),
      row('Animaciones', 'Una, al cargar', 'Aparición al desplazarse', 'Ligadas al desplazamiento y a la luz'),
      row('Microinteracciones', 'Estados de botones y campos', 'Menús, filtros y tarjetas', 'Diseñadas a medida para cada gesto'),
      row('Transiciones', false, 'Fundido entre páginas', 'La imagen continúa de una página a otra'),
      row('Experiencias interactivas', false, 'Filtros y selector de consulta', 'Antes y después, puntos de detalle y maqueta'),
      row('Configuradores', false, false, 'Diseña tu casa y mira cómo cambia'),
      row('Elementos inmersivos', false, false, 'Hero cinematográfico y 3D ligero'),
    ],
  },
];
