import { firstInvalid, wireValidation } from '@/scripts/demo-form';
import { t, money } from '@/scripts/i18n';
import { unit, type ShopItem, type Ship } from './cart';
import { h, optionText, orderCode, paintTotals } from './view';
export function checkout(cart: ReturnType<typeof import('./cart').createCart>, catalog: Map<string, ShopItem>) {
  const root = document.querySelector<HTMLElement>('[data-pay]')!; const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!; const form = q<HTMLFormElement>('form'); const steps = [...root.querySelectorAll<HTMLElement>('[data-step]')]; const marks = [...root.querySelectorAll('.steps li')]; let at = 0;
  if (!cart.lines.length) { root.hidden = true; document.querySelector<HTMLElement>('[data-pay-empty]')!.hidden = false; return; }
  const ship = () => String(new FormData(form).get('ship')) as Ship; const val = (k: string) => String(new FormData(form).get(k) ?? '');
  const paint = () => { paintTotals(root, cart.totals(ship())); q('[data-mini]').replaceChildren(...cart.lines.map((l) => { const p = catalog.get(l.id)!; const o = optionText(p, l); return h('li', {}, h('span', {}, `${l.qty} × ${p.name}${o ? `, ${o.toLowerCase()}` : ''}`), h('span', { class: 'price' }, money(unit(p, l.opts) * l.qty))); })); };
  const show = (i: number, focus = true) => { at = i; steps.forEach((s, k) => (s.hidden = k !== i)); marks.forEach((m, k) => { m.classList.toggle('done', k < i); if (k === i) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current'); }); q('[data-acts]').hidden = i === 3; q('[data-back]').hidden = !i; q('[data-next]').textContent = i === 2 ? t('Confirmar pedido de prueba') : t('Continuar'); if (focus) { root.scrollIntoView(); steps[i]!.querySelector('h2')!.focus({ preventScroll: true }); } };
  wireValidation(form); form.addEventListener('change', () => at < 3 && paint()); q('[data-back]').addEventListener('click', () => show(at - 1));
  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (at === 3) return; const bad = firstInvalid(steps[at]!); if (bad) { bad.focus(); return; }
    if (at === 1) { const wrap = form.querySelector<HTMLInputElement>('[name=wrap]:checked'); const rows: [string, string][] = [[t('Entrega'), `${val('nombre')}, ${val('dir')}, ${val('cp')} ${val('loc')}`], [t('Envío'), ship() === 'montaje' ? t('Con montaje') : t('A pie de puerta')]]; if (wrap) rows.push([t('Envoltorio'), wrap.dataset.tName!]); if (val('nota')) rows.push([t('Nota'), val('nota')]); rows.push([t('Total'), money(cart.totals(ship()).total)]); q('[data-sum]').replaceChildren(...rows.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b)))); }
    if (at === 2) { q('[data-ref]').textContent = orderCode(); cart.clear(); form.reset(); } show(at + 1);
  });
  paint(); show(0, false);
}
