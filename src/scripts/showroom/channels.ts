import { site } from '@/config/site';
import { t } from '@/scripts/i18n';
/** Canales de contacto con el mensaje ya redactado. Siempre los abre y los envía la persona. */
const { whatsapp, email } = site.contact;
export const channels = {
  whatsapp: { on: !!whatsapp, label: 'WhatsApp', href: (s: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(`${t('Hola, quiero pedir presupuesto para una web.')}\n\n${s}`)}` },
  correo: { on: !!email, label: t('tu correo'), href: (s: string) => `mailto:${email}?subject=${encodeURIComponent(t('Solicitud de presupuesto web'))}&body=${encodeURIComponent(s.replace(/\n/g, '\r\n'))}` },
};
export type Channel = keyof typeof channels;
export const openChannel = (c: Channel, s: string) => { const h = channels[c].href(s); if (c === 'whatsapp') window.open(h, '_blank', 'noopener'); else location.href = h; };
export async function copyText(text: string, btn: HTMLElement, pre?: HTMLElement) { try { await navigator.clipboard.writeText(text); btn.textContent = t('Copiado'); } catch { if (pre) getSelection()?.selectAllChildren(pre); btn.textContent = t('Texto seleccionado: usa Copiar'); } }
