import { money } from '@/scripts/i18n';
/** Pinta la butaca con las opciones marcadas en un formulario y devuelve su selección. */
export function wireChair(form: HTMLFormElement, stage: HTMLElement) {
  const q = (n: string) => form.querySelector<HTMLInputElement>(`[name=${n}]:checked`); const names = ['tela', 'madera', 'extra'];
  const paint = () => {
    const f = q('tela')!, w = q('madera'); stage.style.setProperty('--tela', f.dataset.mix!); stage.style.setProperty('--page', f.dataset.page!); stage.style.setProperty('--madera', w?.dataset.mix ?? '#fff');
    document.querySelectorAll('[data-f-name]').forEach((e) => (e.textContent = f.dataset.tName!)); document.querySelectorAll('[data-f-note]').forEach((e) => (e.textContent = f.dataset.tNote!)); document.querySelectorAll('[data-w-name]').forEach((e) => (e.textContent = w?.dataset.tName ?? ''));
    const total = 68900 + names.reduce((s, n) => s + Number(q(n)?.dataset.add ?? 0), 0); document.querySelectorAll('[data-c-price]').forEach((e) => (e.textContent = money(total, false)));
  };
  form.addEventListener('change', paint); paint(); return { paint, picked: () => names.map((n) => q(n)!.value) };
}
