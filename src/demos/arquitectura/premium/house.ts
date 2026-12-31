/** Conecta la maqueta con la página: usa un worker si el navegador lo permite y, si no, el hilo principal. */
import type { HouseState } from './house-engine';
export type { HouseState, HouseType, Wall } from './house-engine';
export interface House { set(next: Partial<HouseState>): void; state: HouseState }

export async function createHouse(canvas: HTMLCanvasElement, initial: Partial<HouseState> = {}): Promise<House | null> {
  const state: HouseState = { type: 'dos', wall: 'cal', water: true, hour: 10, yaw: -32, open: 0, ...initial };
  const view = { dpr: devicePixelRatio || 1, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches };
  const box = () => { const r = canvas.getBoundingClientRect(); return [r.width, r.height] as [number, number]; };
  let send: (m: { state?: Partial<HouseState>; size?: [number, number] }) => void;

  if ('transferControlToOffscreen' in canvas && supportsWorkerGl()) {
    const worker = new Worker(new URL('./house.worker.ts', import.meta.url), { type: 'module' });
    const offscreen = canvas.transferControlToOffscreen();
    const answer = new Promise<boolean>((done) => { worker.onmessage = (e) => done(e.data === 'ready'); worker.onerror = () => done(false); });
    worker.postMessage({ canvas: offscreen, state, ...view }, [offscreen]);
    worker.postMessage({ size: box() });
    if (!(await answer)) { worker.terminate(); return null; }
    send = (m) => worker.postMessage(m);
  } else {
    const { createEngine } = await import('./house-engine');
    const engine = await createEngine(canvas, state, view);
    if (!engine) return null;
    send = (m) => { if (m.state) engine.set(m.state); if (m.size) engine.size(...m.size); };
  }

  new ResizeObserver(() => send({ size: box() })).observe(canvas);
  const house: House = { state, set(next) { Object.assign(state, next); send({ state: next }); } };

  // Un dedo en horizontal gira la maqueta; en vertical la página sigue desplazándose.
  let last: number | null = null;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', (e) => { last = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (last === null) return; house.set({ yaw: state.yaw - (e.clientX - last) * 0.45 }); last = e.clientX; });
  for (const ev of ['pointerup', 'pointercancel'] as const) canvas.addEventListener(ev, () => (last = null));
  return house;
}

/** Safari anterior a la versión 17 crea OffscreenCanvas, pero sin WebGL 2. */
function supportsWorkerGl() {
  try {
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch { return false; }
}

export const clock = (hour: number) => `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.round((hour % 1) * 60) % 60).padStart(2, '0')}`;
