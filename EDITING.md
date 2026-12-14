# Making this site yours

Run it locally: `npm install` once, then `npm run dev` → http://localhost:3000

## 1. Personal info: `content/site.ts`
Name, role, email, GitHub, LinkedIn, hero headline and rotating words,
stats strip, About text, Contact text, footer. One file.

- **Contact form:** paste your own Formspree ID into `formspreeId`
  (free at formspree.io). It is empty on purpose; until you set it the
  form opens the visitor's email app addressed to your email.

## 2. Files to replace: `public/`
- `public/burak-headshot.jpg`: your profile photo (portrait, 4:5). If you swap it, give the new file a new name and update `headshot` in `content/site.ts`, so browsers don't keep showing the old one.
- `public/resume.pdf`: your résumé
- `app/icon.svg`, `app/icon.png`, `app/apple-icon.png`: browser tab icon
- `public/work/*`: images used on project pages
- `public/life/*`: photos in the "Off the clock" section; titles, captions and crop (`focus`) are in `site.life` in `content/site.ts`

## 3. Colors: `app/globals.css` (top `:root` block)
| Token | What it colors |
|---|---|
| `--ground`, `--ground-2`, `--ground-3` | page background, cards, panels |
| `--paper`, `--paper-dim`, `--paper-faint` | text (main, secondary, faint) |
| `--accent` (+ `--accent-dim`, `--accent-hover`) | main highlight: links, rotating word, results |
| `--support` (+ `--support-dim`) | second highlight: eyebrow labels, numbers |
| `--panel-from`, `--panel-to` | gradient on project cards |
| `--rule`, `--rule-strong` | thin divider lines |

The hero's dot animation (`components/ui/data-to-chart.tsx`) reads these
tokens automatically. Hardcoded colors remain only in
`app/opengraph-image.tsx` (link-preview image), `app/icon.svg`, and the
animated chart colors in `components/ExpandableCard.tsx` and
`components/charts/DepartureWindow.tsx`.

## 4. Projects
- **Featured projects (big scrolling cards):** `studies` list in
  `components/sections/FeaturedWork.tsx`. Each has a small chart: `BarCompare` (bars) or
  `StepFlow` (numbered steps) in `components/charts/`: reuse them for new projects.
- **Case-study pages:** `app/work/<slug>/page.tsx`, one folder per featured
  project. Copy a folder, rename it to your project's slug, edit the text.
  Also list your pages in `app/sitemap.ts`.
- **More projects (draggable row):** `tier2` list in
  `components/sections/MoreProjects.tsx`.
- **Résumé section:** `education`, `certifications`, `experience`, `skills`,
  `summary` lists at the top of `components/sections/ResumeBlock.tsx`.
- **Link preview image text:** `app/opengraph-image.tsx`.

## 5. Search engines (SEO)
Everything below is generated or served automatically on every deploy.

| File / feature | Where it lives | What it does |
|---|---|---|
| `/sitemap.xml` | `app/sitemap.ts` | Lists every page (and your photos) for Google. **Add new project slugs here.** |
| `/robots.txt` | `public/robots.txt` | Lets all crawlers in and points them to the sitemap |
| `/manifest.webmanifest` | `app/manifest.ts` | App name, icons, theme color |
| `/llms.txt` | `public/llms.txt` | Plain-text summary for AI search (ChatGPT, Perplexity, Google AI). Update when projects change. |
| `/humans.txt` | `public/humans.txt` | Credits |
| `/.well-known/security.txt` | `public/.well-known/` | Security contact (renew the `Expires` date yearly) |
| `/og.png` | `app/og.png/route.tsx` | Link-preview image |
| `/404.html` | `app/not-found.tsx` | Friendly page for broken links |
| IndexNow key | `public/37a5774356417797c931ecb6ae2f510d.txt` | Lets you ping Bing/Yandex when pages change |
| Person + Website data | `lib/structured-data.ts` (home) | Tells Google this site is the official page of Burak Ataseven |
| Project + breadcrumb data | `lib/structured-data.ts` (each `/work/*` page) | Shows "Burak Ataseven › Work › Project" in results |
| Titles, descriptions, canonical URLs, share previews | `app/layout.tsx`, `lib/meta.ts` | Per-page search and share metadata |

**Google Search Console** is set up for `burakataseven.com` (verified by a TXT record in Cloudflare; don't delete it). After big changes, use *URL inspection → Request indexing*.

**When you add a project page:** create `app/work/<slug>/page.tsx` (copy an existing one, keep its `PAGE` block), then add the slug to `app/sitemap.ts` and a line to `public/llms.txt`.
