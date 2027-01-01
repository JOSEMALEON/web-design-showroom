import { money } from '@/scripts/i18n';
import { unit, type ShopItem } from './cart';
/** Ficha con variantes: lee las opciones, cambia la foto y actualiza el precio. */
export function wireOptions(form: HTMLFormElement, p: ShopItem, photos: HTMLElement) {
  const picked = () => p.options.map((_, i) => String(new FormData(form).get(`o${i}`)));
  const paint = () => {
    const opts = picked(); document.querySelectorAll('[data-price]').forEach((e) => (e.textContent = money(unit(p, opts), false)));
    const key = [...form.querySelectorAll<HTMLInputElement>('[data-visual]:checked')].map((i) => i.value).join('-'); const all = [...photos.querySelectorAll<HTMLElement>('[data-variant]')]; const hit = all.find((v) => v.dataset.variant === key) ?? all[0]!;
    all.forEach((v) => (v.hidden = v !== hit)); hit.querySelector('img')!.loading = 'eager';
  };
  form.addEventListener('change', paint); paint(); return picked;
}
