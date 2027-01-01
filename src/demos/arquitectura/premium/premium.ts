import { t } from '@/scripts/i18n';
/** Comportamientos de Premium. Todo responde a una acción del visitante: desplazar, tocar o arrastrar. */
import type { House } from './house';
const root = document.documentElement;
const body = document.body;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];
const one = <T extends HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);

/* ---------- Reloj y luz de la página ---------- */
const clockEl = one('[data-clock]')!;
const hand = one('[data-clock-hand]')!;
export function setHour(text: string) {
  if (clockEl.textContent === text) return;
  clockEl.textContent = text;
  const [h, m] = text.split(':').map(Number);
  hand.style.setProperty('--turn', `${((h! % 12) + m! / 60) * 30}deg`);
}
{ const now = clockEl.textContent!; clockEl.textContent = ''; setHour(now); }

const setLight = (light: string) => {
  // Las fichas de obra conservan el color propio de cada proyecto.
  if (body.classList.contains('con-tono')) return;
  body.className = body.className.replace(/luz-\w+/, `luz-${light}`);
};
const sections = all('[data-light]');
if (sections.length) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const { light, hour } = (e.target as HTMLElement).dataset;
    if (light) setLight(light);
    if (hour) setHour(hour);
  }), { rootMargin: '-50% 0px -49% 0px' });
  sections.forEach((s) => io.observe(s));
}

/* ---------- Cabecera: se aparta al bajar y vuelve al subir ---------- */
const top = one('[data-top]')!;
let lastY = scrollY;
const day = one('[data-day]');
addEventListener('scroll', () => {
  const y = scrollY;
  const inDay = day ? y < day.offsetHeight - innerHeight : false;
  if (Math.abs(y - lastY) < 6) return;
  top.classList.toggle('away', !inDay && y > lastY && y > innerHeight * 0.6);
  top.classList.toggle('solid', !inDay && y < lastY && y > innerHeight);
  lastY = y;
}, { passive: true });
/** Tinta de la cabecera sobre imágenes a sangre. */
const overlay = all('[data-top-ink]');
if (overlay.length) {
  const io = new IntersectionObserver(() => {
    const line = 60;
    const hit = overlay.find((el) => { const r = el.getBoundingClientRect(); return r.top <= line + 60 && r.bottom > line + 60; });
    if (hit) top.style.setProperty('--top-ink', hit.dataset.topInk!); else top.style.removeProperty('--top-ink');
    top.classList.toggle('over', Boolean(hit));
  }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
  overlay.forEach((el) => io.observe(el));
}

/* ---------- Portada: un día ligado al desplazamiento ---------- */
if (day) {
  const pics = all('.day-pic', day);
  const lines = all('.day-line', day);
  const hours = lines.map((l) => l.dataset.hour!);
  const ink = ['#101a3c', '#ffffff', '#101a3c', '#ffffff'];
  const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h! * 60 + m!; };
  let queued = false;
  // Las luces siguientes se descargan cuando la primera ya se ha pintado.
  const load = () => pics.slice(1).forEach((p) => p.querySelectorAll<HTMLElement>('[data-srcset],[data-src]').forEach((n) => {
    if (n.dataset.srcset) n.setAttribute('srcset', n.dataset.srcset);
    if (n.dataset.src) n.setAttribute('src', n.dataset.src);
  }));
  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 2500 }) : setTimeout(load, 600));
  document.readyState === 'complete' ? whenIdle() : addEventListener('load', whenIdle, { once: true });

  const paint = () => {
    queued = false;
    const max = day.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, scrollY / max));
    if (scrollY > day.offsetHeight + innerHeight) return;
    if (!reduce) day.style.setProperty('--p', p.toFixed(4)); else one('.day-ticks', day)!.style.setProperty('--p', p.toFixed(4));
    const f = p * 3;
    // Cada luz se mantiene un tramo y después funde con la siguiente.
    pics.forEach((pic, i) => { if (i) pic.style.opacity = String(Math.min(1, Math.max(0, (f - i + 0.72) / 0.5))); });
    const i = Math.min(3, Math.floor(f + 0.5));
    lines.forEach((l, k) => { l.classList.toggle('on', k === i); });
    top.style.setProperty('--top-ink', scrollY < max + innerHeight - 80 ? ink[i]! : '');
    if (scrollY >= max + innerHeight - 80) top.style.removeProperty('--top-ink');
    if (scrollY < max + innerHeight / 2) {
      const a = Math.min(2, Math.floor(f)), t = f - a;
      const m = Math.round((toMin(hours[a]!) + (toMin(hours[a + 1]!) - toMin(hours[a]!)) * t) / 5) * 5;
      setHour(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  all<HTMLAnchorElement>('.day-ticks a', day).forEach((a, i) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: ((day.offsetHeight - innerHeight) * i) / 3, behavior: reduce ? 'auto' : 'smooth' });
  }));
  paint();
}

/* ---------- Recorrido horizontal con profundidad ---------- */
all('[data-walk]').forEach((track) => {
  const items = all('.walk-item', track);
  if (!reduce) {
    let q = false;
    const move = () => { q = false; items.forEach((it) => { const r = it.getBoundingClientRect(); it.style.setProperty('--shift', String(Math.min(1, Math.max(0, 1 - (r.left + r.width) / (innerWidth + r.width))))); }); };
    track.addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }
  // Con ratón también se puede arrastrar; con el dedo basta el desplazamiento nativo.
  let start = 0, from = 0, moved = false, down = false;
  track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; start = e.clientX; from = track.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!down) return; const d = e.clientX - start; if (Math.abs(d) > 6) { moved = true; track.style.scrollSnapType = 'none'; track.scrollLeft = from - d; } });
  addEventListener('pointerup', () => { if (down) { down = false; track.style.scrollSnapType = ''; } });
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  const wrap = track.closest('section')!;
  const step = (d: number) => track.scrollBy({ left: d * innerWidth * 0.7, behavior: reduce ? 'auto' : 'smooth' });
  one('[data-prev]', wrap)?.addEventListener('click', () => step(-1));
  one('[data-next]', wrap)?.addEventListener('click', () => step(1));
});

/* ---------- Antes y después ---------- */
all('[data-compare]').forEach((box) => {
  const input = one<HTMLInputElement>('input', box)!;
  const set = (v: number) => {
    const x = Math.min(100, Math.max(0, v));
    input.value = String(x);
    input.setAttribute('aria-valuetext', t('{a} % antes, {d} % después', { a: Math.round(x), d: Math.round(100 - x) }));
    box.style.setProperty('--x', `${x}%`);
  };
  input.addEventListener('input', () => set(input.valueAsNumber));
  let on = false;
  const at = (e: PointerEvent) => { const r = box.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
  box.addEventListener('pointerdown', (e) => { on = true; box.setPointerCapture(e.pointerId); if (e.pointerType === 'mouse') at(e); input.focus({ preventScroll: true }); });
  box.addEventListener('pointermove', (e) => { if (on) at(e); });
  box.addEventListener('pointerup', (e) => { if (on) at(e); on = false; });
  box.addEventListener('pointercancel', () => (on = false));
});

/* ---------- Detalles explorables, materiales y capítulos ---------- */
all('[data-spots]').forEach((box) => {
  const buttons = all('button', box);
  const texts = all('.spots-text > div', box);
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    buttons.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
    texts.forEach((t, k) => (t.hidden = k !== i));
  }));
});
all('.mats').forEach((m) => { const bs = all('button', m); bs.forEach((b) => b.addEventListener('click', () => bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b))))); });

/** Enlaza bloques de texto con las imágenes de fondo: la que cruza el centro manda. */
function follow(items: HTMLElement[], pics: HTMLElement[], change?: (i: number) => void) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const i = items.indexOf(e.target as HTMLElement);
    items.forEach((x, k) => x.classList.toggle('on', k === i));
    pics.forEach((p, k) => p.classList.toggle('on', k === i));
    change?.(i);
  }), { rootMargin: '-50% 0px -49% 0px' });
  items.forEach((x) => io.observe(x));
}
const chapters = one('[data-chapters]');
if (chapters) {
  const pics = all('.chapters-pic picture', chapters);
  const items = all('.chapter', chapters);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = items.indexOf(e.target as HTMLElement); pics.forEach((p, k) => p.classList.toggle('on', k <= i)); } }), { rootMargin: '-55% 0px -44% 0px' });
  items.forEach((x) => io.observe(x));
}
const index = one('[data-index]');
if (index) {
  const items = all('.index-list li', index);
  const pics = all('.index-bg picture', index);
  follow(items, pics, (i) => setHour(items[i]!.dataset.hour!));
  items.forEach((it, i) => one('a', it)!.addEventListener('focus', () => { pics.forEach((p, k) => p.classList.toggle('on', k === i)); }));
}
all('.v-menu nav a').forEach((a) => ['pointerenter', 'focus'].forEach((ev) => a.addEventListener(ev, () => all('.v-menu-pics picture').forEach((p, i) => p.classList.toggle('on', i === Number(a.dataset.pic))))));

/* ---------- Maqueta solar: se descarga solo al acercarse ---------- */
export function mountHouse(box: HTMLElement, ready: (h: House, clock: (n: number) => string) => void, initial = {}) {
  const io = new IntersectionObserver(async (es) => {
    if (!es.some((e) => e.isIntersecting)) return;
    io.disconnect();
    // La maqueta espera a que la página esté lista para usarse.
    if (document.readyState !== 'complete') await new Promise((r) => addEventListener('load', r, { once: true }));
    const { createHouse, clock } = await import('./house');
    const canvas = one<HTMLCanvasElement>('canvas', box)!;
    const h = await createHouse(canvas, initial);
    if (!h) { canvas.hidden = true; return; }
    box.classList.add('ready');
    ready(h, clock);
  }, { rootMargin: '300px' });
  io.observe(box);
}
const sun = one('[data-sun]');
if (sun) {
  const range = one<HTMLInputElement>('[data-hour-range]', sun)!;
  const out = one('[data-hour-out]', sun)!;
  const text = one('[data-hour-text]', sun)!;
  const notes: [number, string][] = [[9, t('El primer sol entra por el este y alcanza la mesa del desayuno.')], [12, t('La fachada sur se ilumina. El vuelo empieza a dar sombra al salón.')], [15.5, t('El sol está alto: la planta de arriba protege por completo la de abajo.')], [19, t('La luz baja y se alarga. El olivo dibuja su sombra sobre el muro.')], [21, t('Último sol del oeste, filtrado por los cipreses.')], [25, t('Ya no hay sol. Las ventanas iluminan la terraza y el agua.')]];
  mountHouse(one('.house', sun)!, (h, clock) => {
    const show = () => {
      const v = range.valueAsNumber;
      h.set({ hour: v });
      out.textContent = clock(v); setHour(clock(v));
      range.setAttribute('aria-valuetext', clock(v));
      const n = notes.find(([max]) => v < max)![1];
      if (text.textContent !== n) text.textContent = n;
    };
    range.addEventListener('input', show);
    one('[data-open-house]', sun)!.addEventListener('click', (e) => {
      const b = e.currentTarget as HTMLButtonElement;
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      h.set({ open: on ? 1 : 0 });
    });
    one('[data-turn]', sun)!.addEventListener('click', () => h.set({ yaw: h.state.yaw + 45 }));
  }, { hour: range.valueAsNumber });
}
root.classList.add('v-ready');
