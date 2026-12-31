/** Dibuja la maqueta fuera del hilo principal para que la página nunca se detenga. */
import { createEngine, type Engine, type HouseState } from './house-engine';
type Message = { canvas?: OffscreenCanvas; state?: Partial<HouseState>; size?: [number, number]; dpr?: number; reduce?: boolean };
let engine: Engine | null = null;
const pending: Message[] = [];
const apply = (m: Message) => { if (m.state) engine!.set(m.state); if (m.size) engine!.size(...m.size); };
addEventListener('message', async (e: MessageEvent<Message>) => {
  const m = e.data;
  if (m.canvas) {
    engine = await createEngine(m.canvas, m.state ?? {}, { dpr: m.dpr ?? 1, reduce: Boolean(m.reduce) });
    if (engine) pending.forEach(apply);
    postMessage(engine ? 'ready' : 'fail');
  } else if (engine) apply(m);
  else pending.push(m);
});
