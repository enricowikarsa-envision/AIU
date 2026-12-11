// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { routes } from './src/i18n/ui.ts';

// Change `site` when the custom domain is connected.
const site = 'https://aiuna.vercel.app';

/* hreflang pairs for the sitemap, matching the <link rel="alternate"> tags in Base.astro:
   the route map (the EN and ID paths differ, e.g. /training = /id/pelatihan) plus blog
   articles that share a translationKey. */
const pairs = new Map(); // path -> { en, id }
for (const r of Object.values(routes)) { pairs.set(r.en, r); pairs.set(r.id, r); }
const blogDir = './src/content/blog';
const byKey = {};
for (const lang of ['en', 'id']) {
  const dir = path.join(blogDir, lang);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f))) {
    const fm = fs.readFileSync(path.join(dir, f), 'utf8').split('---')[1] ?? '';
    if (/^draft:\s*true/m.test(fm)) continue;
    const key = fm.match(/^translationKey:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
    if (!key) continue;
    const slug = f.replace(/\.mdx?$/, '');
    (byKey[key] ??= {})[lang] = lang === 'en' ? `/blog/${slug}` : `/id/blog/${slug}`;
  }
}
for (const p of Object.values(byKey)) if (p.en && p.id) { pairs.set(p.en, p); pairs.set(p.id, p); }

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'id'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      serialize(item) {
        const p = pairs.get(new URL(item.url).pathname.replace(/\/$/, '') || '/');
        item.links = p
          ? [
              { lang: 'en', url: site + p.en },
              { lang: 'id', url: site + p.id },
              { lang: 'x-default', url: site + p.en },
            ]
          : undefined;
        return item;
      },
    }),
  ],
});
