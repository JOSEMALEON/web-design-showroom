/** Lógica de la barra del showroom: simulador, modo presentación y compartir. */
type DeviceId = 'ordenador' | 'tablet' | 'movil';
const DEVICES: Record<DeviceId, { label: string; w: number; h: number; radius: number; rotates: boolean }> = {
  ordenador: { label: 'Ordenador', w: 1440, h: 900, radius: 6, rotates: false },
  tablet: { label: 'Tablet', w: 820, h: 1180, radius: 22, rotates: true },
  movil: { label: 'Móvil', w: 390, h: 844, radius: 44, rotates: true },
};
const root = document.documentElement;
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;

if (window.self === window.top) init();

function init() {
  const bar = $('[data-demo-bar]');
  const sim = $('[data-sim]');
  const stage = $('[data-stage]');
  const frame = $('[data-frame]');
  const label = $('[data-sim-label]');
  const rotate = $<HTMLButtonElement>('[data-rotate]');
  const more = $<HTMLButtonElement>('[data-more]');
  const exit = $<HTMLButtonElement>('[data-exit]');
  const status = $('[data-bar-status]');
  const toast = $('[data-toast]');
  const deviceButtons = [...bar.querySelectorAll<HTMLButtonElement>('[data-device]')];
  const siblings = () => [...document.body.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el !== bar && el !== sim && el !== toast && el.tagName !== 'SCRIPT');

  let device: DeviceId | null = null;
  let landscape = false;
  let iframe: HTMLIFrameElement | null = null;

  const setParam = (path?: string) => {
    const next = new URL(path ?? location.href, location.href);
    next.searchParams.delete('presentacion');
    if (device) next.searchParams.set('dispositivo', device);
    else next.searchParams.delete('dispositivo');
    history.replaceState(history.state, '', next);
  };

  const fit = () => {
    if (!device || !iframe) return;
    const d = DEVICES[device];
    const [w, h] = landscape && d.rotates ? [d.h, d.w] : [d.w, d.h];
    const pad = stage.clientWidth < 600 ? 28 : 56;
    const scale = Math.min(1, (stage.clientWidth - pad) / w, (stage.clientHeight - pad) / h);
    // El iframe conserva su ancho real: sus media queries responden como en el dispositivo.
    Object.assign(iframe.style, { width: `${w}px`, height: `${h}px`, transform: `scale(${scale})`, transformOrigin: '0 0', borderRadius: `${d.radius}px` });
    Object.assign(frame.style, { width: `${w * scale}px`, height: `${h * scale}px` });
    frame.style.setProperty('--radius', `${d.radius * scale}px`);
    label.textContent = `${d.label}, ${w} × ${h}`;
    const zoom = document.createElement('span');
    zoom.textContent = ` px, al ${Math.round(scale * 100)} %`;
    label.append(zoom);
  };

  const open = (id: DeviceId) => {
    const first = !device;
    device = id;
    sim.hidden = false;
    root.classList.add('is-simulating');
    siblings().forEach((el) => (el.inert = true));
    deviceButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.device === id)));
    rotate.hidden = !DEVICES[id].rotates;
    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.title = 'Demostración en el dispositivo simulado';
      const src = new URL(location.href);
      src.searchParams.delete('dispositivo');
      src.searchParams.delete('presentacion');
      iframe.src = src.href;
      iframe.addEventListener('load', () => {
        // La URL de la barra sigue a la página que se visita dentro del dispositivo.
        try {
          const inner = iframe!.contentWindow!.location;
          if (inner.origin === location.origin && device) {
            setParam(inner.pathname + inner.search + inner.hash);
            document.title = iframe!.contentDocument!.title;
          }
        } catch { /* página externa: se conserva la última URL conocida */ }
      });
      frame.replaceChildren(iframe);
    }
    fit();
    if (!first) setParam();
    else setParam(location.href);
    syncLevelLinks();
    status.textContent = `Simulando ${DEVICES[id].label.toLowerCase()}`;
    closeMore();
  };

  const close = () => {
    if (!device) return;
    const target = new URL(location.href);
    const moved = iframe?.contentWindow && safePath(iframe) !== startPath;
    device = null;
    if (moved) {
      // Se navegó dentro del dispositivo: continúa en esa misma página a tamaño completo.
      target.searchParams.delete('dispositivo');
      location.replace(target);
      return;
    }
    iframe?.remove();
    iframe = null;
    sim.hidden = true;
    root.classList.remove('is-simulating');
    siblings().forEach((el) => (el.inert = false));
    deviceButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    setParam();
    syncLevelLinks();
    status.textContent = 'Simulador cerrado';
  };
  const startPath = location.pathname;
  const safePath = (f: HTMLIFrameElement) => { try { const p = f.contentWindow!.location.pathname; return p === 'blank' ? startPath : p; } catch { return startPath; } };

  const syncLevelLinks = () => bar.querySelectorAll<HTMLAnchorElement>('[data-level-link]').forEach((a) => {
    const u = new URL(a.href);
    if (device) u.searchParams.set('dispositivo', device); else u.searchParams.delete('dispositivo');
    a.href = u.href;
  });

  let toastTimer = 0;
  const notify = (text: string) => {
    toast.textContent = text;
    toast.hidden = false;
    status.textContent = text;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => (toast.hidden = true), 3200);
  };

  let quiet = 0;
  const hush = () => { exit.classList.remove('is-quiet'); clearTimeout(quiet); quiet = window.setTimeout(() => exit.classList.add('is-quiet'), 3500); };
  const present = (on: boolean) => {
    if (on && device) close();
    try { on ? sessionStorage.setItem('presentacion', '1') : sessionStorage.removeItem('presentacion'); } catch { /* navegación privada */ }
    root.classList.toggle('is-presenting', on);
    if (on) { hush(); closeMore(); exit.focus({ preventScroll: true }); }
    else { clearTimeout(quiet); setParam(); bar.querySelector<HTMLElement>('[data-present]')!.focus({ preventScroll: true }); }
    window.dispatchEvent(new Event('resize'));
  };

  const closeMore = () => more.setAttribute('aria-expanded', 'false');

  deviceButtons.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.device as DeviceId;
    if (device === id) close(); else open(id);
  }));
  rotate.addEventListener('click', () => { landscape = !landscape; fit(); });
  sim.querySelector('[data-sim-close]')!.addEventListener('click', close);
  more.addEventListener('click', () => more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true')));
  document.addEventListener('pointerdown', (e) => { if (!bar.contains(e.target as Node)) closeMore(); });
  bar.querySelector('[data-present]')!.addEventListener('click', () => present(true));
  exit.addEventListener('click', () => present(false));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (more.getAttribute('aria-expanded') === 'true') { closeMore(); more.focus(); }
    else if (root.classList.contains('is-presenting')) present(false);
    else if (device) close();
  });
  bar.querySelector('[data-share]')!.addEventListener('click', async () => {
    const link = location.href;
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { await navigator.share({ title: document.title, url: link }); return; }
      await navigator.clipboard.writeText(link);
      notify('Enlace copiado');
    } catch (err) {
      if ((err as Error).name !== 'AbortError') notify(`Copia este enlace: ${link}`);
    }
  });
  new ResizeObserver(fit).observe(stage);

  const requested = new URLSearchParams(location.search).get('dispositivo');
  if (root.classList.contains('is-presenting')) hush();
  else if (requested && requested in DEVICES) open(requested as DeviceId);
  // Safari restaura páginas desde la caché al volver atrás: se sincroniza el modo.
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    let on = false;
    try { on = sessionStorage.getItem('presentacion') === '1'; } catch { /* sin acceso */ }
    root.classList.toggle('is-presenting', on);
    if (on) hush();
  });
}
