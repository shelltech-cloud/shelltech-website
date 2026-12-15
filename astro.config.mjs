// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Canonical production URL — used for canonicals, sitemap and OG tags.
  site: 'https://www.shelltech.cloud/',

  // Bilingual EN / PT-BR: locale is a path prefix handled by our own routes
  // (see src/i18n/ui.ts and src/pages/[locale]/), so the site stays fully
  // static on GitHub Pages. (Astro's own i18n.routing:'manual' is not used
  // because it requires a middleware file even in static builds.)

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});