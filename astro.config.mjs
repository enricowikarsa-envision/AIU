// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { routes } from './src/i18n/ui.ts';

// Main address: www.aiuna.id (aiuna.id and aiuna.vercel.app redirect here).
const site = 'https://www.aiuna.id';

/* hreflang pairs for the sitemap, matching the <link rel="alternate"> tags in Base.astro.
   The EN and ID paths differ (/training = /id/pelatihan), so the sitemap's own i18n option
   cannot pair them. Sources: the route map, the in-house pillar page, the industry pages
   (slugs read from src/data/industryPages.ts) and blog articles that share a translationKey. */
const pairs = new Map(); // path -> { en, id }
const add = (p) => { pairs.set(p.en, p); pairs.set(p.id, p); };
for (const r of Object.values(routes)) add(r);
add({ en: '/in-house-ai-training', id: '/id/pelatihan-ai-in-house' });
const ind = fs.readFileSync('./src/data/industryPages.ts', 'utf8');
for (const m of ind.matchAll(/key:\s*'[^']+',\s*en:\s*'([^']+)',\s*id:\s*'([^']+)'/g)) {
  add({ en: `/industries/${m[1]}`, id: `/id/industri/${m[2]}` });
}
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
for (const p of Object.values(byKey)) if (p.en && p.id) add(p);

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
      lastmod: new Date(),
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
