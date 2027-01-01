import { createSet } from '@/scripts/store';
import { createCart, readCatalog } from './cart';
export const catalog = readCatalog();
export const cart = createCart('nordik-premium', catalog);
export const compare = createSet('nordik-comparar', 3);
export const openCart = () => dispatchEvent(new Event('nordik:cart'));
