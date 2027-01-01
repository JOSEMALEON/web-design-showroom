/** Aviso breve para lo que en una web real saldría fuera (redes, perfiles): data-note="texto". También copia: data-copy="valor". */
import { t } from './i18n';
const box = document.createElement('div'); box.className = 'note'; box.setAttribute('role', 'status'); document.body.append(box); let timer = 0;
export const note = (s: string) => { clearTimeout(timer); box.textContent = s; box.classList.add('on'); timer = window.setTimeout(() => box.classList.remove('on'), 5000); };
/** Copia al portapapeles; si el navegador no lo permite, enseña el texto para copiarlo a mano. */
export const copy = async (s: string, done: string) => { try { await navigator.clipboard.writeText(s); note(done); } catch { note(t('Cópialo a mano: {s}', { s })); } };
document.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-t-note], [data-copy]'); if (!b) return; if (b.dataset.copy) void copy(b.dataset.copy, t('Copiado: {s}', { s: b.dataset.copy })); else note(b.dataset.tNote!); });
