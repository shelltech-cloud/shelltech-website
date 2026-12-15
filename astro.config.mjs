// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Canonical production URL — used for canonicals, sitemap and OG tags.
  // Until DNS is cut over, GitHub Pages also serves this at
  // https://shelltech-cloud.github.io/shelltech-website/
  site: 'https://www.shelltech.cloud/',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});