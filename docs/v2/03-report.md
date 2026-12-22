# OUSSDsgn 2.0 · Final report

Branch: `portfolio-v2-art-direction` · Preview: https://oussamaaba-github-io-git-por-1b392b-oussama-s-projects-909f6756.vercel.app (private; sign in to Vercel) · Live site and `main`: unchanged until you approve the merge.

## 1. Summary

The portfolio has been repositioned from a template-like "Senior Graphic Designer" site into an art-directed portfolio for a multidisciplinary designer moving toward art direction. Every page was redesigned on the existing stack (Next.js + the Keystatic dashboard). No facts, clients, results or images were invented; where information is missing, it is marked as a placeholder (visible on previews, hidden live).

## 2. Design direction (Direction A · Index)

- **Paper and ink:** warm paper `#f1ede4`, near-black ink `#141310`, a second paper `#e8e3d8` for image wells.
- **Red as a signal, not decoration:** brand red `#e1334f` for large type and accents; a deeper `#c2233c` for small red text so it passes contrast.
- **Type:** Archivo (variable width) for structure, expanded and heavy for big titles; Instrument Serif for voice (statements, project and article titles). Inter Tight is gone.
- **Shape:** square corners everywhere, captions under images, thin rules and indexes instead of cards.
- **Motion:** quiet fade-and-rise on scroll; above-the-fold content appears immediately.

## 3. Pages

| Page | What changed |
|---|---|
| Home | 10 sections → 6: name headline, statement + lead project, numbered index of featured work, composed featured projects, how I work, independent work, clients/experience/quote, contact block |
| Work | Three tiers: Featured (pairs of unequal size), More projects, Archive index; text tabs; Ongoing projects (apps) restyled |
| Case studies (22) | Serif title with case number, full-bleed cover, intro + facts (client, services, role, deliverables, year, link), numbered chapters, captions, per-row layouts |
| About | Red portrait (its only use) + first-person intro; story (linguist by training, how I work, where I'm heading); experience, education, tools, quote, clients, explorations |
| Experiments (new) | Self-initiated work, clearly labelled; seeded with Abstract Gradient Lettering and Visual Explorations |
| Journal / articles | Lead article + grid; articles set for reading |
| Store / products | Text tabs, square tags, serif names; marketplaces as an index |
| Contact / 404 | On paper with the shared header; form restyled (behaviour unchanged) |

Navigation: Work · Experiments · Journal · Store · About. Contact lives in the footer and in the contact block at the end of every page.

## 4. Preserved

All routes and redirects; all 22 published projects (none deleted), their images, text, years and links; the 5 articles, videos and share buttons; the Store, product pages and downloads; the apps and their links; the contact form (Web3Forms); the Algiers clock; drafts hidden live; the dashboard (every field still editable, old fields kept and labelled "unused in V2"); your no-em-dash rule.

## 5. Technical improvements

- **Speed (throttled phone, largest content shown):** Home 1.53s → 1.34s, Work 2.58s → 1.54s, Case study 2.08s → 1.29s, About 1.36s → 1.19s, Journal 2.13s → 1.31s, Store 2.12s → 1.18s. Layout shift 0 everywhere.
- **SEO:** fixed a live bug where every page declared the home page as its canonical address; added sitemap.xml (38 pages), robots.txt (dashboard excluded), share images per project and article plus a typographic default share image, and Person structured data.
- **Accessibility:** small red text and form placeholders brought to WCAG AA contrast; one H1 per page; every image has alt text.
- **Maintenance:** 8 unused components removed; stylesheet 1,739 → 1,293 lines; the content check now validates every dashboard collection automatically; unfilled TODO details no longer reach the browser on the live site.

## 6. QA results

- 38 pages crawled on a production build: 0 broken pages, 0 broken images, 0 console errors, 0 visible TODOs or em dashes.
- Every page checked at 1440px and 390px: no horizontal overflow.
- Contact form validation tested (nothing sent). Dashboard loads with all new sections.

## 7. Known issues and open items (need you)

1. **Store downloads broken live (urgent, also on the current site):** Caviara and Gonya links return "Page Not Found"; Division's folder asks visitors to sign in. Re-share in Google Drive (Anyone with the link · Viewer) and paste the new links in Dashboard → Store page.
2. **Your role** on the 8 featured projects (yellow placeholder on previews, hidden live).
3. **Deliverables** I listed from what the images show: please check them.
4. **Draft copy to review:** the three "How I work" principles (Page text) and the About story.
5. **Print specs** for Infinix and Doubby dôr (still TODO, hidden live).
6. **Visual Explorations:** tick AI-assisted if they were made with AI tools.
7. The hidden Gradient Lettering draft project now duplicates the experiment; delete it if you like.
8. Behance, GitHub, Magnific and flashgraphic.net links could not be checked from the build environment; please click one of each.

## 8. Git

`v1-final` (branch) = the current live site, kept as a restore point. Commits on `portfolio-v2-art-direction`: phase 1 audit, phase 2 direction, home/foundation, Work, case studies, About, Experiments, Journal/Store/Contact/404, quality pass.

## 9. Going live

1. Review the preview link above.
2. When approved, merge `portfolio-v2-art-direction` into `main`; Vercel publishes it in about a minute.
3. If anything goes wrong, redeploy the `v1-final` commit in Vercel, or reset `main` to `v1-final`.
4. Dashboard edits made on `main` in the meantime are merged into V2 before going live.
