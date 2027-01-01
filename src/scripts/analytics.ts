/**
 * Capa de medición. Sin proveedor configurado no sale ningún dato del navegador.
 * Solo acepta los eventos y propiedades de esta lista: un nombre, un correo o un mensaje no pueden colarse.
 */
import { site } from '@/config/site';
const events = {
  demo_open: ['sector', 'level'], sector_select: ['sector'], simulator_device: ['device'], compare_levels: ['sector', 'a', 'b'], presentation: ['state'],
  favourite: ['sector', 'level', 'state'], recommendation: ['sector', 'level'], configurator: ['sector', 'level'], service_cta: ['service'], quote_open: ['channel'], demo_action: ['sector', 'action'], share: ['sector', 'level'], language: ['to'],
} as const;
export type EventName = keyof typeof events;
export function track(name: EventName, props: Record<string, string> = {}) {
  const allowed = events[name] as readonly string[] | undefined; if (!allowed) return;
  const clean = Object.fromEntries(Object.entries(props).filter(([k, v]) => allowed.includes(k) && /^[a-z0-9-]{1,24}$/i.test(v)));
  dispatchEvent(new CustomEvent('lws:track', { detail: { name, props: clean } }));
  const { provider, endpoint, domain } = site.analytics; if (provider === 'none' || !endpoint || navigator.doNotTrack === '1') return;
  const url = location.origin + location.pathname;
  const body = JSON.stringify(provider === 'plausible' ? { name, domain, url, props: clean } : { name, props: clean, path: location.pathname });
  fetch(endpoint, { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
}
