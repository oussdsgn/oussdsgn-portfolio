# OUSSDsgn 2.0 · Phase 1 audit

Date: 21 Dec 2026 · Branch: `portfolio-v2-art-direction` · Checked against the live site (https://oussdsgn.vercel.app), which is identical to this branch at the time of writing.

## 0. Checkpoint (done, verified on GitHub)

| What | Where | Status |
|---|---|---|
| Current site, untouched | branch `main` @ `ece1631` | live on Vercel |
| Frozen copy of v1 | branch `v1-final` @ `ece1631` | pushed, verified with `git ls-remote` |
| Redesign work | branch `portfolio-v2-art-direction` | pushed, verified |

A git *tag* `v1-final` also exists locally, but this cloud session is not allowed to push tags (GitHub answered 403). The `v1-final` branch is an equivalent restore point. To restore v1 at any time: reset `main` to `v1-final`, or redeploy that commit in Vercel.

Important: the dashboard (/keystatic) saves to `main`. While V2 is in progress, content edits land on `main` only, and will be merged into the V2 branch regularly.

## 1. Urgent: live bug found during the audit

All three font downloads in the Store are broken for visitors:

| Product | Download link | What a visitor gets |
|---|---|---|
| Caviara | Google Drive file | **Page Not Found** (404) |
| Gonya | Google Drive file | **Page Not Found** (404) |
| Division | Google Drive folder | **Sign-in page** (folder not shared publicly) |

Fix (only you can do it): in Google Drive, set each file/folder to *Anyone with the link · Viewer*, copy the new link, paste it in Dashboard → Store page → product → Download link. This should be fixed on `main` now, not wait for V2.

## 2. Architecture

- **Framework:** Next.js 16.5 (App Router), React 19, TypeScript. Dependencies are lean: Keystatic (dashboard), Lenis (smooth scroll). No CSS framework.
- **Content:** everything lives in `content/` as JSON plus images, edited through Keystatic at `/keystatic` (GitHub login, commits to `main`). `scripts/build-content.mjs` turns it into typed data in `src/data/site.ts`.
- **Styling:** one stylesheet, `src/app/globals.css` (1,292 lines, 9 breakpoints), with tokens on `:root` (black, white, greys, red accent `#e1334f`, radius 12px).
- **Font:** Inter Tight (Google, via `next/font`). This is the font your brief rules out.
- **Hosting:** Vercel, `main` = production, every other branch gets a preview URL automatically.
- **Output:** 42 pages, all prerendered static. Only the dashboard API is dynamic.

Verdict: the stack is sound and should stay. The redesign is a presentation and content job, not a rebuild.

## 3. Inventory

**Routes (37 public pages, all crawled):** `/` · `/projects` (Work) · 22 project pages · `/journal` + 5 articles · `/store` + 4 product pages · `/about` · `/contact` · 404. Plus `/keystatic` (dashboard) and redirects for removed pages.

**Components (36):** header (nav, Algiers clock, mobile menu), footer, hero, marquee, work gallery and filters, case-study media blocks (text, gallery, specs, before/after, video), lightbox, archive with product mockups (boxes, roll-ups, billboards, phones, browser, worn medal), device mockups, testimonials, animated counters, store (cards, filters, product page, gallery), ongoing apps, journal cards and share buttons, contact form (Web3Forms), custom cursor, reveal animations, smooth scroll.

**Content:**
- 22 published projects + 2 drafts (hidden live), 357 images (58 MB of source files, served optimised by Next.js).
- 5 journal articles, 4 store products, 3 apps.
- About: 8 experience entries, 3 education entries, 14 client logos, 5 visual explorations, tools, languages.
- Home: 4 services, 4 process steps, 1 testimonial, 4 numbers.

## 4. Project content: what exists vs what case studies need

| Group | Projects | What's there | Case-study potential |
|---|---|---|---|
| **A. Written** | Infinix × PUBG, Doubby dôr, Adem Fitt, Heetch, INPHA-MédiS, Ultra Rapide, Twsel, INNOVEA | 130–300 words each: intro, Challenge/Problem, Solution (INNOVEA also Concept + Guidelines), 3–20 images | **Strong.** Real text exists. Missing: your exact role, brief/objectives as given by the client, deliverables list, outcome. |
| **B. Gallery + one line** | Dikra Madjdouline, Ariadne, Hiba & Co, Algérie Poste, Power Limb | 70–115 words, 5–14 images, Behance link | Good galleries; a short case study needs your input. |
| **C. Gallery only** | A+ English, Vitasens, Glow Body, eSook, Lekna, Playing Cards, Sonatrach 60, Sisters, Farida's Halawiyat | under 35 words, Behance link | Keep as visual galleries ("archive" tier). |
| Drafts (hidden) | Gradient Lettering, YouTube Thumbnails | placeholders | Candidates for the Experiments section. |

Gaps that must come from you, not me:
- **Your role per project.** Seven projects list "Art Direction" as a service. The brief says never to exaggerate, so for each of these please confirm: did you set the direction, or execute inside someone else's (agency or brand)?
- **Years** for Infinix × PUBG and Doubby dôr (still "TODO").
- **Print specs** for the two packaging projects (Pantone, board, finishes, print method), still TODO.
- **Experience length:** the site says "7+ years" (About and numbers); the brief says 8+; the CV shows freelance since 2017. Which is right?

## 5. Design: strengths worth keeping

1. **The case-study page bones** (e.g. Heetch): full-bleed cover, services/year/info header, alternating image rows and text sections, "Next project" at the end. It's the best part of the site and the right base for V2.
2. **Real, strong imagery.** Heetch, Infinix × PUBG, INNOVEA and Doubby dôr are good enough to carry large, confident layouts.
3. **Restraint in colour:** black, white and one red. It's recognisable; the red portrait lighting is the most "ownable" visual on the site.
4. **Details with character:** the Algiers clock, the product mockups in the archive (roll-ups, billboards, worn medal), the Store and apps. These feel personal, not templated.
5. **Technical health:** zero layout shift on every page measured, no console errors, no broken internal links or images, fast pages (see §7).

## 6. Design: weaknesses (being critical, as asked)

1. **The headline is a job title.** "SENIOR GRAPHIC DESIGNER" over a portrait says rank, not point of view, and contradicts the new positioning (multidisciplinary, moving toward art direction). The first screen is 100% portrait; no work is visible until the second scroll.
2. **The red portrait is used three times** (home hero, About hero, contact banner on every page). It stops being a signature and becomes wallpaper.
3. **The home page reads like an agency template.** It has 10 stacked sections and is 10,800 px tall on desktop, 13,300 px on mobile. Numbered labels like "03 ( Selected Works ) © 2026", a generic 4-step process (Discovery, Strategy, Design, Delivery) and a numbers strip all appear in countless agency themes.
4. **Generic copy, exactly what the brief bans:**
   - "Thoughtful, high-impact visuals… built to leave a lasting impression" (home intro).
   - "Leave a lasting impression" (said twice on the home page).
   - "Where strong ideas meet clean execution", and "I strengthen brand identities, grow engagement and deliver high-impact digital and print work" (About).
5. **No hierarchy in the work.** 22 projects in an identical two-column grid: Infinix × PUBG has the same weight as a lash studio logo. The Work page title is "PROJECTS" in caps, while the menu says "Work".
6. **Every case study is the same template.** A packaging project, a campaign and a brand system are presented identically. No captions on images, no deliverables list, no role line, no credits.
7. **Everything is a rounded card** (12px radius on every image, tile, card and badge), including the Store and app tiles I built recently.
8. **About opens with the same red portrait, then a paragraph that starts grey** and only darkens as you scroll. It's a nice effect, but hard to read, and it hides the most important sentence.
9. **Testimonials:** one quote, from your manager at AMS. As a single item in a "Testimonials" section it looks thin; better as a quote inside About.
10. **Footer:** a very large "D" logo with a lot of empty space, and the social links in pale grey (low contrast).
11. **Typography:** one family (Inter Tight) doing everything at similar weights. There's scale contrast, but no typographic voice.

## 7. Technical audit

**Crawl (live, desktop):** 37 pages, 0 errors, 0 broken images, 0 images without alt, 0 console errors.

**External links (44):** all fine except the three Drive links above. Behance, GitHub, Magnific and flashgraphic.net could not be checked from this environment (blocked here, not necessarily broken); please click one of each.

**Speed** (live site; mobile = throttled phone on 4G):

| Page | Mobile LCP | Desktop LCP | Layout shift (CLS) |
|---|---|---|---|
| Home | 1.9s | 1.5s | 0 |
| Work | **2.9s** (needs improvement) | 1.9s | 0 |
| Case study (Infinix) | 2.5s | 1.6s | 0 |
| About | 1.6s | 1.2s | 0 |
| Store | 2.3s | 1.7s | 0 |

Good is under 2.5s. Only the Work page on mobile is over, because many images load at once.

**Other technical notes:**
- **Lenis smooth scroll:** an extra library that changes how scrolling feels. Worth reconsidering under "avoid excessive JS", or keeping only on desktop.
- **Custom cursor:** fine on desktop, irrelevant on touch.
- **One big stylesheet:** workable, but V2 should split it by area so it stays maintainable.
- **SEO:** titles and descriptions exist per page. There is no structured data (Person / CreativeWork), no Open Graph image per project (only products have one), and no sitemap or robots file.

## 8. Must be preserved

- Every route and URL (the redirects for removed projects stay).
- Dashboard editing for every piece of content, including new V2 fields.
- The contact form (Web3Forms key), the email, the social links and the Algiers clock.
- The Store: products, product pages, filters, downloads, and the Gumroad / Magnific / DeviantArt links.
- The Journal articles, share buttons, Nomad / Ultimate Sevens links and videos.
- The apps (Ongoing projects) and their links.
- Draft hiding on the live site, images through `next/image` (blur placeholders, no layout shift).
- No em dashes in site copy (your rule).

## 9. Reuse vs redesign

| Keep as is (logic) | Keep, restyle | Redesign |
|---|---|---|
| Content pipeline, Keystatic, data loader | Case-study blocks (add variants: captions, full-bleed, role, deliverables, credits) | Home hero and home structure |
| Reveal / lightbox / image handling | Header, footer, filters, Store, apps, journal cards | Work page hierarchy (featured vs archive) |
| Contact form, clock, share buttons | Archive mockups | About page narrative |
| Redirects, drafts, SEO metadata | | New: Experiments section |

## 10. What I need from you before Phase 2

1. **Fix the three Drive links** (see §1).
2. **Your top 5–6 projects, in order.** They get full case studies and the biggest space on the home page.
3. **Your role on each of those**, especially where "Art Direction" is listed. A one-word answer per project is enough: *directed* / *co-directed* / *executed*.
4. **Years of experience:** 7+ or 8+?
5. **Fonts:** free only, or a budget for a licensed typeface (e.g. Helvetica Neue's web licence)?
6. **Experiments:** send whatever speculative or personal work you want shown (concepts, AI explorations, type studies, the gradient lettering), with one line each.
7. **The portrait:** keep the red portrait as your signature (used once, deliberately), or are there other photos of you?

Next step after your answers: Phase 2, a creative-direction proposal with 2–3 homepage mockups (type, colour, layout) for you to choose from. No code changes before you approve one.
