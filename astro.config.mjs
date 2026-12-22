import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site's public address. Canonical links, share tags and the sitemap are all built from it.
export default defineConfig({
  site: 'https://www.astrascale.ai',
  trailingSlash: 'never',
  // Lossless: keeps the spaces between inline elements that Astro's default would strip.
  compressHTML: true,
  build: {
    // One file per page (about.html). Vercel's cleanUrls then serves it at /about.
    format: 'file',
  },
  integrations: [sitemap()],
});
