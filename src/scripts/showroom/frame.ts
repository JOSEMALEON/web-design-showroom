/** Ventana con una web real dentro, a su anchura de verdad y escalada para que quepa. */
export const devices = { ordenador: [1440, 900], tablet: [768, 1024], movil: [390, 844] } as const;
export type Device = keyof typeof devices;
export function createFrame(box: HTMLElement) {
  const frame = document.createElement('iframe'); const shell = document.createElement('div'); shell.className = 'fr-shell'; frame.title = box.dataset.title ?? ''; shell.append(frame); box.append(shell);
  let w = 1440, h = 900, src = '';
  const fit = () => { const k = Math.min(box.clientWidth / w, box.clientHeight / h, 1); if (!k) return; frame.style.width = `${w}px`; frame.style.height = `${h}px`; frame.style.transform = `scale(${k})`; shell.style.width = `${Math.floor(w * k)}px`; shell.style.height = `${Math.floor(h * k)}px`; };
  new ResizeObserver(fit).observe(box);
  frame.addEventListener('load', () => { box.classList.remove('loading'); box.classList.add('ready'); });
  return {
    size(d: Device, turned = false) { const [a, b] = devices[d]; [w, h] = turned ? [b, a] : [a, b]; box.dataset.device = d; fit(); },
    open(href: string, title: string) { if (href === src) return; src = href; frame.title = title; box.classList.add('loading'); frame.src = href; },
    /** Libera la memoria de la web que no se está viendo. */
    close() { if (src) { src = ''; frame.src = 'about:blank'; } },
    /** Página en la que está ahora quien navega dentro. */
    current() { try { const l = frame.contentWindow!.location; return l.protocol.startsWith('http') ? l.href : src; } catch { return src; } },
    get w() { return w; }, get h() { return h; },
  };
}
