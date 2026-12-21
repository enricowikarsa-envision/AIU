// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Main address: www.aiuna.id (aiuna.id and aiuna.vercel.app redirect here).
export default defineConfig({
  site: 'https://www.aiuna.id',
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      lastmod: new Date(),
      i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id-ID' } },
    }),
  ],
});
