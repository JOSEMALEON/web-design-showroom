/** Las páginas de /en/ se escriben una sola vez, en español, y se traducen aquí al compilar. */
import { defineMiddleware } from 'astro:middleware';
import { isEnglish, toEnglish } from '@/i18n';

export const onRequest = defineMiddleware(async ({ url }, next) => {
  const res = await next();
  if (!isEnglish(url.pathname) || !res.headers.get('content-type')?.includes('text/html')) return res;
  return new Response(toEnglish(await res.text()), { status: res.status, headers: res.headers });
});
