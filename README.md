# AIU website

Astro site for AI University & Agency. English at `/`, Indonesian at `/id`. Deployed on Vercel.

- **Write an article:** see [WRITING.md](WRITING.md).
- **Edit page copy:** most text lives in `src/data/site.ts` (services, industries, case studies, team) and `src/i18n/ui.ts` (navigation, buttons). Page-specific copy is at the top of each file in `src/views/`.
- **Pages:** `src/pages/` (EN) and `src/pages/id/` (ID). Each route renders a view from `src/views/` with `lang="en"` or `lang="id"`.
- **Scroll engine:** `public/sc/` is the scroll-craft engine. Do not edit it; style the markup instead.
- **Images:** statues in `public/assets/`, social image `public/og.png`, fonts (self-hosted Geist) in `public/fonts/`.
- **Domain:** when a custom domain is connected, change `site` in `astro.config.mjs`, and the URLs in `public/robots.txt` and `public/llms.txt`.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # outputs to dist/
```
