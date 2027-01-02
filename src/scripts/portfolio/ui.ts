import { track } from '@/scripts/analytics';
/** Tema claro u oscuro: se recuerda en el navegador y cambia con un fundido donde se puede. */
const root = document.documentElement, b = document.querySelector<HTMLElement>('[data-theme-go]')!, meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const paint = () => { const light = root.dataset.theme === 'claro'; b.setAttribute('aria-pressed', String(light)); meta.content = b.dataset[light ? 'claro' : 'oscuro']!; };
/** Una transición interrumpida por otra no es un error: el cambio se hace igual. */
const hush = (v?: ViewTransition | null) => { v?.ready.catch(() => {}); v?.finished.catch(() => {}); v?.updateCallbackDone.catch(() => {}); };
type Turn = Event & { viewTransition?: ViewTransition | null; activation?: { entry?: { url?: string | null } } };
const level = /^.*?\/portfolio\/[a-z]+\//.exec(location.pathname)?.[0] ?? location.pathname;
addEventListener('pagereveal', (ev) => hush((ev as Turn).viewTransition));
/* Al salir hacia otra web del catálogo no hay transición: la página de destino no la espera. */
addEventListener('pageswap', (ev) => { const { viewTransition: v, activation: a } = ev as Turn; hush(v); if (v && !(a?.entry?.url && new URL(a.entry.url).pathname.startsWith(level))) v.skipTransition(); });
/** Cambio con transición de vista si el navegador la tiene; si no, directo. */
export const swap = (f: () => void) => { if (still.matches || !document.startViewTransition) f(); else hush(document.startViewTransition(f)); };
b.addEventListener('click', () => swap(() => { root.dataset.theme = root.dataset.theme === 'claro' ? 'oscuro' : 'claro'; paint(); try { localStorage.setItem('dv-tema', root.dataset.theme); } catch { /* solo en esta página */ } })); paint();
/** Sección a la vista. */
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-sec]')];
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => (a.dataset.sec === e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }), { rootMargin: '-40% 0px -55%' });
links.forEach((a) => { const s = document.getElementById(a.dataset.sec!); if (s) io.observe(s); });
document.querySelectorAll('a[download]').forEach((a) => a.addEventListener('click', () => track('demo_action', { sector: 'portfolio', action: 'cv' })));
