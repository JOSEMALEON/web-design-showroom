import type { APIRoute } from 'astro';
import { url } from '@/lib/url';
/** En una página de proyecto de GitHub, los buscadores solo leen el robots.txt de la raíz del dominio; este sirve al usar dominio propio. */
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(url('/sitemap-index.xml'), site).href}\n`);
