/** Catálogo de fotografías de los sectores nuevos. Procedencia y licencia: docs/RECURSOS.md */
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>(['/src/assets/restaurantes/*.webp', '/src/assets/inmobiliarias/*.webp', '/src/assets/tiendas/*.webp'], { eager: true });
const alts = {
  'restaurantes/brasas': 'Un rodaballo en su besuguera sobre las brasas encendidas, junto a ramas de olivo',
  'restaurantes/sala': 'Comedor con azulejo verde, mesas de nogal y un olivo centenario bajo un lucernario',
  'restaurantes/terraza': 'Terraza de piedra al anochecer, con una mesa larga y velas bajo los olivos',
  'restaurantes/aceite': 'Hilo de aceite de oliva verde cayendo sobre un plato de cerámica',
  'restaurantes/manos': 'Manos de una cocinera terminando un plato con pinzas',
  'restaurantes/pulpo': 'Pata de pulpo a la brasa sobre crema de patata ahumada',
  'restaurantes/tomate': 'Tomates asados a la brasa con burrata y albahaca',
  'restaurantes/lubina': 'Lubina de piel tostada con hinojo y emulsión de hierbas',
  'restaurantes/arroz': 'Arroz meloso con gambas rojas en paella de hierro',
  'restaurantes/cordero': 'Chuletas de cordero al sarmiento con ajo asado y romero',
  'restaurantes/berenjena': 'Berenjena asada a la ceniza con romesco y almendra',
  'restaurantes/bizcocho': 'Bizcocho de aceite con naranja confitada y yogur',
  'restaurantes/pan': 'Rebanadas de pan de masa madre a la brasa con aceite y sal en escamas',
  'restaurantes/alcachofa': 'Alcachofas a la brasa con jamón y limón',
  'restaurantes/chocolate': 'Crema de chocolate con aceite, sal e higos a la brasa',
  'inmobiliarias/pinar': 'Villa de hormigón claro y vidrio entre pinos, con una piscina larga delante',
  'inmobiliarias/atico': 'Terraza de un ático con suelo de travertino y vistas al puerto',
  'inmobiliarias/acantilado': 'Casa de piedra y vidrio suspendida sobre un acantilado al anochecer',
  'inmobiliarias/loft': 'Loft de doble altura en una antigua fábrica de ladrillo con ventanales de acero',
  'inmobiliarias/principal': 'Salón de un piso señorial rehabilitado con molduras y suelo hidráulico',
  'inmobiliarias/patio': 'Patio interior de ladrillo claro con un árbol y un canal de agua',
  'inmobiliarias/jardin': 'Dúplex en planta baja abierto a un jardín privado con tarima',
  'inmobiliarias/mirador': 'Estudio luminoso con mirador sobre los tejados y carpintería de roble',
  'inmobiliarias/salon': 'Salón amplio con ventanales a un pinar y chimenea de travertino',
  'inmobiliarias/cocina': 'Cocina abierta con isla de piedra clara y armarios de roble',
  'inmobiliarias/dormitorio': 'Dormitorio sereno con cabecero de roble y cortinas ligeras',
  'inmobiliarias/bano': 'Baño de travertino con bañera exenta junto a la ventana',
  'inmobiliarias/comedor': 'Comedor con mesa redonda de piedra abierto al mar',
  'inmobiliarias/oficina': 'Despacho de la inmobiliaria con planos y una maqueta blanca sobre la mesa',
  'inmobiliarias/costa': 'Vista aérea de un pueblo costero mediterráneo con puerto y pinares',
  'tiendas/sillon': 'Butaca de roble claro tapizada en bouclé blanco',
  'tiendas/silla': 'Silla de comedor de roble con asiento de cuerda trenzada',
  'tiendas/mesa': 'Mesa de comedor ovalada de roble con patas torneadas',
  'tiendas/sofa': 'Sofá de tres plazas en lana gris con patas de roble',
  'tiendas/estanteria': 'Estantería abierta de roble con cinco baldas',
  'tiendas/lampara-pie': 'Lámpara de pie con trípode de roble y pantalla de lino',
  'tiendas/lampara-techo': 'Lámpara colgante de cúpula en metal verde salvia',
  'tiendas/manta': 'Manta de lana gruesa en ocre, doblada, con flecos',
  'tiendas/cojines': 'Dos cojines de lino, uno azul pizarra y otro crudo',
  'tiendas/jarrones': 'Tres jarrones de gres en blanco, carbón y arena',
  'tiendas/espejo': 'Espejo redondo con marco fino de roble',
  'tiendas/taburete': 'Taburete bajo de tres patas en roble oscuro',
  'tiendas/alfombra': 'Alfombra de lana tejida a mano con líneas geométricas',
  'tiendas/salon': 'Salón escandinavo con butaca de bouclé y vistas a un bosque de abedules nevado',
  'tiendas/comedor': 'Comedor con mesa ovalada de roble, sillas de cuerda y lámpara salvia',
  'tiendas/alcoba': 'Dormitorio al anochecer con manta ocre y cojines azules',
  'tiendas/taller': 'Manos lijando el brazo curvo de una silla de roble en el taller',
} as const;
export type PicKey = keyof typeof alts;
export const hasPicture = (name: string): name is PicKey => `/src/assets/${name}.webp` in files;
export function picture(name: PicKey): { src: ImageMetadata; alt: string } {
  const f = files[`/src/assets/${name}.webp`];
  if (!f) throw new Error(`Falta la fotografía src/assets/${name}.webp`);
  return { src: f.default, alt: alts[name] };
}
