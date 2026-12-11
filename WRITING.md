# Writing a blog article

Articles are Markdown files. Every push to `main` rebuilds the site on Vercel, so publishing = committing a file.

## 1. Create the file

- English: `src/content/blog/en/<url-slug>.md` → published at `/blog/<url-slug>`
- Indonesian: `src/content/blog/id/<url-slug>.md` → published at `/id/blog/<url-slug>`

Use lowercase words and hyphens for the slug, e.g. `ai-for-ppic-teams.md`.

You can create the file straight on GitHub: open the folder, **Add file → Create new file**, paste, **Commit changes**.

## 2. Start with this header

```markdown
---
title: "Your headline, in sentence case"
description: "One or two sentences (max 200 characters). Shown on the blog list, Google and LinkedIn previews."
date: 2026-12-10
author: "Enrico Wikarsa"
tags: ["AI adoption", "Operations"]
translationKey: "ai-for-ppic-teams"
draft: false
cover: "/blog/ai-for-ppic-teams.webp"
coverAlt: "Production planner reviewing a schedule on a laptop on the factory floor"
---

Your article starts here.
```

- `translationKey`: give the EN and ID versions of the same article the same value. The two pages then link to each other and tell Google they are translations. Leave it out if there is only one language.
- `draft: true` keeps the article off the site until you change it to `false`.
- `cover` (optional): an image in `public/blog/`, 16:9, about 1600x900, WebP or JPG. It shows on the blog list, at the top of the article, and as the share image. Use the same file for the EN and ID versions. `coverAlt` describes it in one plain sentence. Without a cover the card stays text only.
- `updated: 2026-12-20` (optional) shows Google the article was revised.

## 3. Write in Markdown

```markdown
## A section heading
### A smaller heading

Normal paragraph. **Bold**, *italic*, [a link](https://example.com).

- a bullet
- another bullet

> A quote

![Describe the image](/blog-images/my-image.webp)
```

Images: put them in `public/blog-images/` (WebP or JPG, under 300 KB) and link them as above.

## House style (AIU design system)

- Sentence case headlines. No emoji. No em dashes: use a period, comma or colon.
- Real numbers only. No invented statistics.
- Indonesian articles use formal "Anda".

## Preview locally (optional)

```bash
npm install
npm run dev
```
Open http://localhost:4321/blog.
