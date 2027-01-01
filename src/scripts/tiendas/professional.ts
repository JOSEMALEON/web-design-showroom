import { createSet } from '@/scripts/store';
import { createCart, readCatalog } from './cart';
export const catalog = readCatalog();
/** Professional: carrito y favoritos persistentes en este navegador. */
export const cart = createCart('nordik-professional', catalog);
export const favs = createSet('nordik-favoritos', 50);
