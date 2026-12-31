/** Menú de servicios accesible, cabecera que se compacta y aparición al desplazarse. */
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu]');
if (menuButton) {
  const item = menuButton.closest('li')!;
  const set = (open: boolean) => menuButton.setAttribute('aria-expanded', String(open));
  menuButton.addEventListener('click', () => set(menuButton.getAttribute('aria-expanded') !== 'true'));
  item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget as Node)) set(false); });
  document.addEventListener('pointerdown', (e) => { if (!item.contains(e.target as Node)) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { set(false); menuButton.focus(); } });
}

const reveal = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reveal.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  // Solo se ocultan los que aún no se ven: nada parpadea al cargar.
  reveal.forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('is-waiting'); io.observe(el); } });
}

/* Carrusel de opiniones: desplazamiento nativo con botones de apoyo. */
document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((c) => {
  const track = c.querySelector<HTMLElement>('[data-track]')!;
  const step = (dir: number) => track.scrollBy({ left: dir * (track.firstElementChild as HTMLElement).offsetWidth, behavior: 'smooth' });
  c.querySelector('[data-prev]')!.addEventListener('click', () => step(-1));
  c.querySelector('[data-next]')!.addEventListener('click', () => step(1));
});
export {};
