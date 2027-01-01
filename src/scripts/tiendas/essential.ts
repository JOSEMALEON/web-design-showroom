import { createCart, readCatalog } from './cart';
export const catalog = readCatalog();
/** Essential: el carrito dura lo que la pestaña. */
export const cart = createCart('nordik-essential', catalog, false);
