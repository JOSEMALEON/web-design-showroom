import { isEnglish } from '@/i18n';
import { url } from '@/lib/url';
/** Currículum en PDF en el idioma de la página. */
export const cvHref = (path: string) => url(`/portfolio/cv-daniel-vega-${isEnglish(path) ? 'en' : 'es'}.pdf`);
