import type { PicKey } from '@/data/images';
export const allergens = { gluten: 'Gluten', lacteos: 'Lácteos', huevo: 'Huevo', pescado: 'Pescado', crustaceos: 'Crustáceos', moluscos: 'Moluscos', frutos: 'Frutos secos', sulfitos: 'Sulfitos' } as const;
export type Allergen = keyof typeof allergens;
export const courses = [
  { id: 'empezar', name: 'Para empezar' },
  { id: 'huerta', name: 'De la huerta' },
  { id: 'mar', name: 'Del mar' },
  { id: 'campo', name: 'Del campo' },
  { id: 'dulce', name: 'Dulce' },
] as const;
export interface Dish {
  id: string; name: string; course: (typeof courses)[number]['id']; price: number;
  text: string; story: string; fire: string; oil: string; allergens: Allergen[]; diet: ('vegetariano' | 'vegano')[];
  img?: PicKey;
  /** Encuadre cuando no es una foto cenital. */
  pos?: string;
  /** Radio del plato en la foto, sobre su alto: permite recortarlo en redondo. */
  r?: number;
}
/** Precios en céntimos. Datos ficticios. */
export const dishes: Dish[] = [
  { id: 'pan-de-masa-madre', name: 'Pan de masa madre a la brasa', course: 'empezar', price: 450, text: 'Con aceite de cosecha temprana y sal en escamas.', story: 'Fermenta treinta horas y se tuesta en el borde de la parrilla, donde el calor es más suave. Lo servimos antes que nada porque explica de qué va esta casa.', fire: 'Calor suave, dos minutos por cara', oil: 'Arbequina', allergens: ['gluten'], diet: ['vegetariano', 'vegano'], img: 'restaurantes/pan' },
  { id: 'tomates-asados', name: 'Tomates asados con burrata', course: 'empezar', price: 1450, text: 'Tres variedades a la brasa, burrata y albahaca.', story: 'Cada variedad pide su tiempo: los pequeños revientan en un minuto y los grandes necesitan diez. Se juntan templados para que la burrata empiece a fundirse.', fire: 'Brasa viva, de uno a diez minutos', oil: 'Hojiblanca', allergens: ['lacteos'], diet: ['vegetariano'], img: 'restaurantes/tomate', r: .435 },
  { id: 'anchoas-y-mantequilla', name: 'Anchoas con mantequilla ahumada', course: 'empezar', price: 1600, text: 'Seis lomos, pan fino y mantequilla de la casa.', story: 'La mantequilla pasa una hora junto al humo del olivo. Nada más.', fire: 'Humo frío de olivo', oil: 'Sin aceite', allergens: ['gluten', 'lacteos', 'pescado'], diet: [] },
  { id: 'alcachofas-y-jamon', name: 'Alcachofas a la brasa con jamón', course: 'huerta', price: 1550, text: 'Abiertas por la mitad, con limón y jamón curado.', story: 'Las asamos enteras entre las cenizas y las abrimos en la mesa de pase. Las hojas de fuera se queman para que el corazón quede tierno.', fire: 'Ceniza, cuarenta minutos', oil: 'Picual', allergens: ['sulfitos'], diet: [], img: 'restaurantes/alcachofa', r: .46 },
  { id: 'berenjena-y-romesco', name: 'Berenjena a la ceniza con romesco', course: 'huerta', price: 1390, text: 'Almendra tostada, menta y romesco de la casa.', story: 'La piel protege la carne mientras el interior se ahúma. El romesco lleva la almendra del desayuno y los pimientos de la noche anterior.', fire: 'Ceniza, treinta minutos', oil: 'Hojiblanca', allergens: ['frutos'], diet: ['vegetariano', 'vegano'], img: 'restaurantes/berenjena', r: .415 },
  { id: 'puerros-y-avellana', name: 'Puerros quemados con avellana', course: 'huerta', price: 1250, text: 'Vinagreta de avellana y yema curada.', story: 'Negros por fuera, dulces por dentro. Se sirven con cuchara.', fire: 'Llama directa, doce minutos', oil: 'Arbequina', allergens: ['frutos', 'huevo', 'sulfitos'], diet: ['vegetariano'] },
  { id: 'pulpo-y-patata', name: 'Pulpo con patata ahumada', course: 'mar', price: 2350, text: 'Pata entera, crema de patata y aceite de pimentón.', story: 'Primero se cuece sin prisa y después pasa por la brasa más fuerte, lo justo para que la piel cruja.', fire: 'Brasa viva, tres minutos', oil: 'Picual con pimentón', allergens: ['moluscos', 'lacteos'], diet: [], img: 'restaurantes/pulpo', r: .445 },
  { id: 'lubina-e-hinojo', name: 'Lubina con hinojo', course: 'mar', price: 2650, text: 'Piel tostada, hinojo a la parrilla y emulsión de hierbas.', story: 'Solo la asamos por el lado de la piel. El resto lo hace el calor del plato.', fire: 'Brasa media, siete minutos', oil: 'Arbequina', allergens: ['pescado'], diet: [], img: 'restaurantes/lubina', r: .49 },
  { id: 'arroz-y-gamba-roja', name: 'Arroz meloso de gamba roja', course: 'mar', price: 2800, text: 'Por persona, mínimo dos. Con fondo de cabezas asadas.', story: 'Las cabezas se asan hasta que huelen a mar y a caramelo. Con ellas hacemos el fondo que lleva el arroz.', fire: 'Leña de encina, dieciocho minutos', oil: 'Hojiblanca', allergens: ['crustaceos', 'pescado', 'sulfitos'], diet: [], img: 'restaurantes/arroz', r: .425 },
  { id: 'rodaballo-entero', name: 'Rodaballo entero a la parrilla', course: 'mar', price: 7200, text: 'Para dos o tres. Con su pilpil.', story: 'En besuguera, con una rociada de aceite y vinagre cada pocos minutos. La gelatina del pescado liga su propia salsa.', fire: 'Brasa media, veinticinco minutos', oil: 'Arbequina', allergens: ['pescado', 'sulfitos'], diet: [], img: 'restaurantes/brasas', pos: '68% 50%' },
  { id: 'cordero-al-sarmiento', name: 'Chuletas de cordero al sarmiento', course: 'campo', price: 2450, text: 'Ajo asado, romero y su jugo.', story: 'El sarmiento arde rápido y perfuma más que ninguna otra leña. Por eso solo lo usamos aquí.', fire: 'Llama de sarmiento, seis minutos', oil: 'Picual', allergens: ['sulfitos'], diet: [], img: 'restaurantes/cordero', r: .435 },
  { id: 'pluma-y-cebolleta', name: 'Pluma ibérica con cebolleta', course: 'campo', price: 2290, text: 'Cebolleta asada entera y mostaza suave.', story: 'Un corte pequeño que agradece el fuego fuerte y el reposo largo.', fire: 'Brasa viva, cinco minutos', oil: 'Picual', allergens: ['sulfitos'], diet: [] },
  { id: 'bizcocho-de-aceite', name: 'Bizcocho de aceite y naranja', course: 'dulce', price: 850, text: 'Naranja confitada y yogur de oveja.', story: 'Se hornea de madrugada con el calor que guarda el ladrillo.', fire: 'Horno de leña en descenso', oil: 'Arbequina', allergens: ['gluten', 'huevo', 'lacteos'], diet: ['vegetariano'], img: 'restaurantes/bizcocho', r: .43 },
  { id: 'chocolate-e-higos', name: 'Chocolate, aceite y sal con higos', course: 'dulce', price: 900, text: 'Crema de chocolate negro sin lácteos.', story: 'Chocolate y aceite llevan siglos siendo merienda. Los higos pasan un minuto por la brasa.', fire: 'Brasa suave, un minuto', oil: 'Hojiblanca', allergens: ['frutos'], diet: ['vegetariano', 'vegano'], img: 'restaurantes/chocolate', r: .415 },
];
export const byCourse = (id: string) => dishes.filter((d) => d.course === id);
/** Importe con coma decimal; las cifras no cambian entre idiomas. */
export const price = (cents: number) => `${(cents / 100).toFixed(2).replace('.', ',').replace(',00', '')} €`;
