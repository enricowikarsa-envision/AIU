# CLAUDE.md: AIU website

Context for Claude Code sessions on this repo. The site was designed and built in a claude.ai chat (December 2026) and handed over here. Read this first, then README.md and WRITING.md.

## What this is

The public website of AIU (formerly AI University & Agency), Jakarta: AI training, automation and systems, content and digital IP, and AI advisory for Indonesian companies. Owner: Enrico Wikarsa (co-founder). Live at https://www.aiuna.id (since December 21, 2026; aiuna.id and aiuna.vercel.app redirect there with a 308).

- Astro 7 static site, `build.format: 'file'`, Vercel with `cleanUrls` (`vercel.json`).
- English at `/`, Indonesian at `/id` (formal "Anda"). Route map in `src/i18n/ui.ts` (`/training` = `/id/pelatihan`, `/services` = `/id/layanan`, `/industries` = `/id/industri`, `/proposal` = `/id/proposal`, `/about` = `/id/tentang`, `/privacy` = `/id/privasi`, `/terms` = `/id/ketentuan`, `/blog` = `/id/blog`). Nav: Training, Services, Industries, Blog, About. `/work` and `/id/studi-kasus` redirect to the case studies on the Industries page (`vercel.json`).
- Blog: markdown in `src/content/blog/en` and `src/content/blog/id`, schema in `src/content.config.ts`, guide in WRITING.md. RSS at `/rss.xml` and `/id/rss.xml`. Article pages (`src/views/BlogPost.astro`) have a right-hand section tracker (stacked lines + H2 titles, active line blue, built from the H2s plus the FAQ, hidden below 1100px), optional per-article `faq` (FAQPage data) and a Person author for founding partners.
- SEO: canonical, hreflang, OG and JSON-LD (ProfessionalService, WebSite, Service, FAQPage) in `src/layouts/Base.astro`; `public/robots.txt`, `public/llms.txt`, sitemap via `@astrojs/sitemap`.
- The AIU schema `@id` is `ORG_ID` in `src/data/site.ts`, shared with enricowikarsa.com. Keep it unchanged, also when the domain moves.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # must finish with no errors before any push
```

## Git and deploy rules

- `main` is production: every push to `main` deploys www.aiuna.id. Never push or merge to `main` without Enrico's explicit approval in the session.
- Work on a branch (e.g. `astro-site` or a feature branch). Branch pushes get Vercel preview URLs, which are protected by Vercel SSO.
- The previous production deployment stays available in Vercel for a one-click rollback.
- The GitHub repo was renamed to `enricowikarsa-envision/AIU` (capitals); the old lowercase URL redirects.

## Where things live

- `src/data/site.ts`: shared bilingual content. Pillars, build steps, levels, principles, plus everything adopted from the December 2026 draft: `stats`, the four `stages` (Training, Consultation, Implementation, Adoption; AIU starts from training), consultation `criteria`, `trust` commitments, training `formats`/`modules`/`includes`/`programs`, `results`, `cases`, 11 `industries`, `clients`, the 4 founding partners in `team`, `story`, `faqCore`. These facts come from AIU and are confirmed by Enrico.
- Pages: Home; Training (formats, module builder without tailored tracks, programs, results, FAQ); Services (how we work, ownership, service lines, ways to engage, data and trust `#trust`, FAQ); Industries (11 industries, case studies `#cases`, training results, own proof); About (story, founding partners, beliefs, commitments); Proposal (form that opens WhatsApp with the answers, nothing stored).
- CTAs: "Request a training proposal" goes to `/proposal`; "Book a free consultation" opens WhatsApp. Both appear in heroes and the CTA band.
- `src/views/*.astro`: one view per page, page copy in an `{ en, id }` object at the top; `src/pages` and `src/pages/id` just render a view with `lang`.
- `src/styles/global.css`: homepage (scroll-craft) styles and the live texture rules; `site.css`: inner pages (nav, drawer, footer, page hero, FAQ accordion, blog, legal); `fonts.css`: self-hosted Geist (OFL, `public/fonts`), subset to the Latin range (U+0000-00FF plus common punctuation, arrows, € and ™; about 22 to 26 KB per file, December 2026). Every character on the site is covered; if copy ever needs characters outside that range, re-subset from the full Geist release with `pyftsubset --layout-features='*' --flavor=woff2`.
- `public/sc/scrollcraft.js|css`: scroll engine. Do not edit; drive it with data attributes (`data-sc-act="pin|pan|flow"`, `data-sc-span`, `data-sc-cue`, `data-sc-kinetic`, `data-sc-pan`, `data-sc-reveal`, `data-sc-parallax`, `data-sc-count`, `data-sc-in`, `data-sc-stagger`, `data-sc-magnet`, `data-sc-drift`). It publishes `--sc-p` (0 to 1) per act. The inline script before it in `Base.astro` applies the phone swaps (`data-sc-span-sm`, `data-sc-act-sm`) and gives pinned acts their height and `.sc-stage` before the engine loads, as the engine does at mount, so a paint before mount already has the final layout (no layout shift); `#hero` also has its height in `global.css` (`320vh`, `220vh` on phones), so keep it in step with its `data-sc-span`.
- `public/sc/bgfx.js`: live WebGL background textures (see below).
- Top-of-page statue: pages with a statue in the hero pass `heroImg` to `Base` (preload). The eager statue `<img>` and that preload are `crossorigin`, because browsers fetch the CSS light mask (same file) in CORS mode; otherwise the image downloads twice.
- `public/assets`: transparent marble statue WebPs (hero, training, automation, content, advisory) and the logo SVG; `public/assets/team`: transparent founding partner cutouts (720x960 WebP), referenced by `photo` in `team`.

## Name and sub-brands (December 2026)

- The brand is **AIU**, tagline **AI for You** (same in English and Indonesian). It is no longer spelled out: do not write "AI University & Agency" anywhere on the site, except the one history line in the About story (`story` in `site.ts`), the footer line `rights` in `src/i18n/ui.ts` ("formerly AI University & Agency", Enrico's decision, December 18, 2026) and llms.txt, which say AIU was founded as / formerly AI University & Agency. The legal firm flagged "University" as a risk, so avoid academic words for AIU itself (university, academy, institute, students, degree).
- "AIU Group" is the umbrella name; it is not a legal entity yet. The PT is planned for January 2027: then the legal pages, the footer © and the schema `legalName` take the PT name.
- Service names stay descriptive (Training, Automation & Systems, Content & Digital IP, Advisory). Each has a sub-brand in `brand` on `pillars`: AIU for Business, AIU Labs, AIU Studio, AIU Advisory. It shows only as a small pill (`.brandtag`, dot + label in the service colour): on the homepage service tabs (dot only on phones), the Services page service blocks and the Training hero. Nav and footer use the service names.
- Domain: www.aiuna.id is the main address since December 21, 2026 (`site` in `astro.config.mjs`). aiuna.id redirects to it in Vercel's domain settings; aiuna.vercel.app redirects to it through the host rule at the top of `vercel.json` (preview URLs are not affected). An older note expected aiu.co.id in January 2027: ask Enrico before planning another move. The contact email aiuniversity2025@gmail.com may change with the domain.
- IndexNow key: `public/fb76222964963db685599bdc71303f98.txt` (served at https://www.aiuna.id/fb76222964963db685599bdc71303f98.txt). Keep it; use it to submit changed URLs. `.github/workflows/indexnow.yml` does this by itself: when Vercel reports a successful Production deployment, it sends the new or changed blog articles (plus /blog, /id/blog and /llms.txt when those change) to IndexNow; URL mapping in `scripts/indexnow-urls.sh`. Other URLs can be sent with a manual run (Actions > IndexNow > Run workflow).

## Design rules (AIU Design System)

The design system is a claude.ai artifact; these are the parts that matter here.

- Tokens: surface `#fcfcfa`, canvas `#f4f3ef`, ink `#171716`, accent `#2f56d9`, night `#0a0c10`. Pillar colours: Training blue `#2f56d9`, Automation green `#2e8a57`, Content amber `#e2a72e`, Advisory coral `#d9533f`.
- Type: Geist Light for display, Geist Mono for small uppercase labels.
- No emoji. No em dashes in site copy. Real numbers only: never invent metrics, timelines, prices, client names or claims.
- Website exception, the aura: blurred pillar-colour fields and grain are allowed on the website only.
- Website exception, eyebrows: a mono label on at most 1 in 3 sections, no numbering, no em dash.
- Logo: use the official paths (`src/components/Logo.astro`), black or white only.
- Signature move "spectrum light" (inline script in Base.astro): the pointer (or scroll on touch) is a light in the colour of the `[data-light]` zone at viewport centre (0 blue, 1 green, 2 amber, 3 coral); it tints the statues (`.lit`) and moves the aura.

## Live textures (`public/sc/bgfx.js`)

`<canvas class="bgfx" data-bgfx="KIND">` inside a positioned parent. Draws only while on screen, a still frame under reduced motion; if WebGL fails the CSS aura stays. The textures start about 2.5 s after the page `load` event (set up one canvas per idle slot, on-screen ones first), so loading and first taps stay light: on Lighthouse mobile this took Home from about 46 to 72, Training 60 to 81, Services 52 to 80 (December 2026). Until a canvas draws its first frame the CSS aura shows; at that frame the canvas gets `.is-live` (fades in) and the parent gets `.has-bgfx`, which fades out its CSS `.aura` and `.grain` (except the hero grain).

Attributes: `data-bg="#hex"` base colour, `data-night` dark mode, `data-seed="n"` animation offset, and `data-bgfx-heal` on an ancestor makes `smear` heal (clean) over the first ~35% of that section's scroll. Blob placement per kind is in `LAYOUT`.

| Kind | Look | Used on the homepage |
|---|---|---|
| `smear` | soft corrupted gradient (torn horizontal bands, faint scanlines) | Hero (heals on scroll), AI opportunity score (stays softly corrupted) |
| `stipple` | stippled gradient, light | Method cards 01 to 06 (frosted panel behind "You leave with") |
| `prism` | prism light, light version | Capability block (`.night.night--light`) |
| `fluteprism` | fluted glass with prism edges | Blog hero and article header |
| `fluted` | fluted glass | Services hero |
| `dotgrid` | square dot grid | Industries hero |

Inner pages: every `PageHero` takes `tex` (stipple on Training, fluted on Services, dotgrid on Industries, prism on About, fluteprism on Blog) with `data-layout="hero"`, which keeps the colour behind the statue; `.ph__veil` keeps the headline and buttons readable. `data-layout="panel"` puts colour in the corners (the light Data and trust section).

The Gap section has no texture by request. The principles section has a soft AIU wordmark silhouette (`.prin__marks .m1`): two thirds of the section height, anchored bottom right, about 6.5% opacity.

## Inner page components (December 2026, branch inner-pages-v2)

- `public/sc/inner.js`: stacking cards (`[data-stack]`), the Training program builder (`form[data-mb]`, submits `?m=01&m=04&f=2` to the proposal form, which prefills modules and format), the Services stage stepper (`[data-stepper]`, a pinned act), the Industries selector (`[data-isel]`, deep links like `/industries#legal` still work), case study story tabs, and icons that draw in.
- `TrustGrid.astro`: Data and trust, light prism, used on Services `#trust` and About commitments. `ClientStrip.astro`: client names drifting above the CTA band on Training, Services, Industries and About (swap in logos when the files arrive). `Num.astro`: count-up numbers. Line icons live in `src/data/icons.ts`.
- About: the four sub-brand names ("One AIU. Four practices.") merge into the AIU wordmark (pinned, CSS driven by `--sc-p`), then the story timeline moves sideways (`data-sc-act="pan"`). Positioning (December 2026, confirmed by Enrico): AIU was built by AI practitioners and operators, not a company that pivoted into AI; never mention competitors. Timeline in `story` (`y`, optional Indonesian `yid`, chapter title `h`, text `t`): 2025 founded (Edward and Enrico met at a global AI conference in Bali; Kristian and Rizki found through their AI content), Year one implementation (AI marketing, n8n automations, AI CRM and custom software), 2026 training (Top Coach Indonesia first, AIU its official partner; AIU Masterclass online course; AI Boss Camp public workshops from Q4), Today Forward Deployed AI (since the second half of 2026). Below it, `#forward-deployed` explains Forward Deployed AI in three steps (leadership first, train top down, plan then build). Founding partners are four tall cards with the large photo on top (2 per row under 1100px, 1 under 600px); each shows Instagram and LinkedIn icons next to the website link, from `social` in `team` (empty URL = icon shown without a link).
- Cases have a short headline figure `big` in `site.ts`, taken from each case's stated result.
- Industries page: the case studies section ("Production systems, not demonstrations", `#cases`) is hidden with `SHOW_CASES = false` in `src/views/Industries.astro`; the markup and `cases` data stay for later. In its place the page shows the homepage testimonial cards (`src/components/Testimonials.astro`, data `testimonials` in `site.ts`) under "Results, in our clients' words" (`#results`). `/work`, the footer "Client results" link and the Industries hero button point to `#results`.
- Training "Recent programs" (`#programs`) are stacked photo cards (`.pstack`/`.pcard`, `[data-stack]`; a plain list under 860px), from `programs` in `site.ts`, in Enrico's order: Assegaf Hamzah & Partners (No. 1 in Hukumonline's Top 100 Indonesian Law Firms 2026), PT Pertamina (Persero) Asset Infrastructure, Top Coach Indonesia, MDS Retailing (Matahari), Sweef Capital. Facts and photos come from Enrico's speaker portfolio (enrico-website `assets/speaker/portfolio`, Top Coach from `assets/logos/tci-3.jpeg`; the MDS photo is a later upload from Enrico), resized to WebP in `public/assets/programs`.
- Blog articles take an optional `cover` and `coverAlt` (see WRITING.md).
- Reduced motion: stacking becomes a plain list, the merge and timeline lay out statically, the strip stops.

## Content status

Confirmed by Enrico (December 2026): headline numbers (300+, 1,000+, 59+, 7 cities), 4 founding partners, the four stages starting from training, proposal within 2 working days, 14-day WhatsApp support, free first consultation, and all case studies, results and industry proof from the draft.

Still Claude-written drafts: service line "typical start", "who it is for" and "how it is delivered" lines, the combos, the homepage gap and symptom copy. Privacy policy and terms are templates (they cite UU No. 27 Tahun 2022), not legal advice; the entity name should change once the PT is incorporated (January 2027).

Founding partner Instagram and LinkedIn URLs are filled in (`social` in `team`, `src/data/site.ts`, December 2026).

Client logos: data in `clients` in `src/data/site.ts`, rendered by `src/components/LogoMarquee.astro`, a two-row marquee (top row drifts left, bottom row right, pause on hover, static under reduced motion) used on Home and, through `ClientStrip.astro`, above the footer on About, Industries, Services and Training. With `rows={1}` the same component is the centered one-row partners marquee on About. Files in `public/assets/clients`, from the enrico-website repo and Enrico's uploads. 23 logos with a per-logo display `height` so each covers about the same visual area (rule in the comment above `clients`), all in full colour (`color: true`; the CSS grey treatment for white-only files stays available). One Vision's silver-on-black logo is shown dark on a transparent background. Added as clients in December 2026, confirmed by Enrico: Menara Santosa, Pertamina, Coursera, PT Sagateknindo Sejati, PT Istana Karang Laut, Folago. Added later in December 2026: SYCA (Start Your Content Academy), a custom AI tool that builds an AI storytelling calendar (also listed as proof under Media, marketing and creative agencies on Industries). Ecosystem partners (not clients) are a separate `partners` list, shown only on the About page (`#partners`, LogoMarquee with `items` and `rows={1}`): Exabytes, Hostinger, IDMC (powered by svo.ai; its white logo is shown with dark letters and the colour svo.ai mark) and Denka Robotics. Below it, the Ecosystem row (`ecosystem` in `site.ts`) shows AIU's own products as a still, centered row of linked logos (files in `public/assets/ecosystem`): AIU Masterclass, AI Boss Camp, KidsPreneur, InsurAktif, Sambungan (the Training page "Beyond corporate programs" cards reuse these logos by matching name); an entry without a `logo` shows its name as text. The AI Boss Camp file had its off-white background removed here.

## Open items

- Custom domain (aiu.co.id): then update `site` in `astro.config.mjs`, `public/robots.txt` and `public/llms.txt`.
- Optional: Vercel Analytics.

## Working with Enrico

- Ask clarifying questions before larger changes.
- He writes in English or Indonesian; for Indonesian-market topics reply in casual Jakarta-style Indonesian-English, keep site copy in formal Indonesian ("Anda").
- Show a preview (branch deploy or screenshots) before anything goes to `main`.
