// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import bilingual from './src/i18n/integration.mjs';

// GitHub Actions pasa SITE_URL y BASE_PATH reales (ver .github/workflows/deploy.yml).
// Los valores por defecto sirven para compilar en local con las mismas rutas.
const site = process.env.SITE_URL || 'https://josemaleon.github.io';
const base = process.env.BASE_PATH ?? '/web-design-showroom';

export default defineConfig({
  site,
  base: base || '/',
  trailingSlash: 'always',
  output: 'static',
  integrations: [bilingual(), sitemap({ filter: (page) => !page.includes('/404') })],
  image: { responsiveStyles: false },
  vite: { build: { assetsInlineLimit: 0 } },
});
