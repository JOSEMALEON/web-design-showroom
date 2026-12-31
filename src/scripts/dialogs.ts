/** Abre y cierra <dialog> con data-open="id" y data-close; también al pulsar fuera. */
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const opener = t.closest<HTMLElement>('[data-open]');
  if (opener) {
    const d = document.getElementById(opener.dataset.open!);
    if (d instanceof HTMLDialogElement) { e.preventDefault(); d.showModal(); }
    return;
  }
  if (t.closest('[data-close]')) t.closest('dialog')?.close();
  else if (t instanceof HTMLDialogElement) t.close();
});
export {};
