/** Galería ampliable: botones con <picture> dentro y un <dialog> con [data-slot], [data-pos], [data-go] y [data-x]. */
export function gallery(root: HTMLElement, dlg: HTMLDialogElement) {
  const all = [...root.querySelectorAll('button')]; let at = 0;
  const show = (i: number) => {
    at = (i + all.length) % all.length; const pic = all[at]!.querySelector('picture')!.cloneNode(true) as HTMLElement;
    pic.querySelectorAll('source, img').forEach((n) => n.setAttribute('sizes', '100vw')); pic.querySelector('img')!.loading = 'eager';
    dlg.querySelector('[data-slot]')!.replaceChildren(pic); dlg.querySelector('[data-pos]')!.textContent = `${at + 1} / ${all.length}`;
  };
  root.addEventListener('click', (e) => { const b = (e.target as Element).closest('button'); if (b) { show(all.indexOf(b)); dlg.showModal(); } });
  dlg.addEventListener('click', (e) => { const b = (e.target as Element).closest('button'); if (e.target === dlg || b?.hasAttribute('data-x')) dlg.close(); else if (b?.dataset.go) show(at + Number(b.dataset.go)); });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  let x = 0; dlg.addEventListener('pointerdown', (e) => (x = e.clientX)); dlg.addEventListener('pointerup', (e) => { if (Math.abs(e.clientX - x) > 50) show(at + (e.clientX < x ? 1 : -1)); });
}
