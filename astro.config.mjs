// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` when the custom domain is connected.
export default defineConfig({
  site: 'https://aiuna.vercel.app',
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
