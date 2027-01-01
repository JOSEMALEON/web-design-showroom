// @ts-check
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Publica cada página de src/pages también bajo /en/, sin duplicar archivos. @returns {import('astro').AstroIntegration} */
export default function bilingual() {
  return {
    name: 'lws-bilingue',
    hooks: {
      'astro:config:setup': ({ injectRoute, config }) => {
        const root = fileURLToPath(new URL('pages/', config.srcDir));
        for (const f of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
          if (!f.endsWith('.astro') || f === '404.astro') continue;
          const route = f.replace(/\\/g, '/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
          injectRoute({ pattern: `/en/${route}`, entrypoint: join(root, relative(root, join(root, f))) });
        }
      },
    },
  };
}
