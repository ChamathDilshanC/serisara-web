# Serisara - සැරිසරා website

Product website of Serisara, a Sri Lankan travel guide and multi-stop trip planner: what the app does, how it works, answers to common questions, and the terms of use and privacy policy.

**Stack:** Next.js 16 (App Router, Cache Components), TypeScript, MUI (Material UI) 9 with Emotion, themed in the style of Material 3. Every page is prerendered; the site has no server code, database or API of its own.

## Status

| Part                                                                            | State                                                                                       |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Home page: hero with three screens, features, how it works, FAQ, coming soon    | Implemented                                                                                 |
| `/privacy` and `/terms` in English, Sinhala and Tamil, from the backend's texts | Implemented. The texts are **drafts**: they say so and ask search engines not to index them |
| 404 page, sitemap, robots.txt, web manifest, icons, social image                | Implemented                                                                                 |
| Security headers                                                                | Implemented, see [next.config.ts](next.config.ts)                                           |
| Store links                                                                     | **Open Question**: there is no store listing yet; the page says "coming soon"               |
| Hosting on Vercel                                                               | **Proposed**: the owner creates the project; see [Deployment](#deployment)                  |

The site collects nothing: no analytics, cookies, forms or third-party scripts.

## Quick start

Needs Node.js 22.13 or newer.

```bash
npm ci
npm run dev          # http://localhost:3000
```

No environment variable is needed. [.env.example](.env.example) lists the optional one.

## Folders

| Path                   | Content                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------- |
| `app/`                 | Routes, metadata files (icons, social image, sitemap, robots, manifest), fonts, global styles |
| `theme/`               | Material 3 colour roles, the MUI theme and its provider                                       |
| `components/sections/` | The sections of the home page with their texts                                                |
| `components/site/`     | Header, footer, phone frame, reveal on scroll                                                 |
| `components/brand/`    | The logo and its mark as inline SVG                                                           |
| `components/legal/`    | The page of a legal text                                                                      |
| `content/legal.json`   | Copy of the backend's legal texts, made by a script                                           |
| `assets/screens/`      | Screenshots of the app                                                                        |
| `lib/`                 | Site facts, rendering of the legal texts                                                      |
| `scripts/`             | `sync-legal.mjs`                                                                              |
| `tests/`               | End-to-end tests with Playwright and axe                                                      |

## Legal texts

The terms of use and the privacy policy are written in the backend (`apps/backend/legal/`) and served there too. This site shows the same texts:

```bash
npm run legal:sync      # copy them from ../backend into content/legal.json
npm run legal:check     # fail if the copy is out of date
```

The main repository's contract workflow runs the check, because this repository's CI cannot read the private backend. Placeholders such as `<LEGAL_NAME>` stay visible until the owner fills in `legal/details.json` in the backend. A language stays a draft until it is marked as reviewed there.

The link to delete an account points to the API, which serves that page.

## Screenshots

They show a test version of the app with sample data, taken in a browser at the size of an iPhone (393 by 852 points, at 3×), in mock mode, on 2026-12-23 after the app took the brand palette and its morphing place cards. The hero shows the home screen, the weather and a route. Replace them with pictures of a real build when one exists, and keep the alternative texts in [components/sections/screens.ts](components/sections/screens.ts) accurate.

## Design

Material 3, chosen by the owner on 2026-12-23 in place of the frosted glass of 2026-12-22. The site is built with MUI; [theme/theme.ts](theme/theme.ts) sets the type scale, the shapes (pill buttons without capitals, cards of 16 and bands of 28 pixels) and flat, tonal surfaces instead of shadows. The colour roles in [theme/scheme.ts](theme/scheme.ts) come from the brand palette chosen on 2026-12-23 (#1B4EF5, #3874FF, #5996FF and #F4CEFF on white, with buttons in #1D6FF4) and are the same as in the app; the theme also puts them on `:root` as `--md-*` variables. The stop red #E5383B stays for dots and the last step, never for text.

Headings use Plus Jakarta Sans (600 and 700), the rest Inter (400 to 700). Both have Latin letters only, so Noto Sans Sinhala and Noto Sans Tamil draw Sinhala and Tamil. All four are under the SIL Open Font License; `next/font` downloads them at build time and the site serves them itself, so no request goes to Google. The two Noto fonts are not preloaded; they load only where such text appears. The wordmark of the logo stays in Montserrat outlines.

MUI's styles are collected while the pages are prerendered (`AppRouterCacheProvider`), so every page arrives styled and is complete without JavaScript. They sit in `@layer mui`, so [app/globals.css](app/globals.css) can add what the theme does not cover: focus rings, motion and the legal texts. The FAQ stays native disclosures instead of MUI accordions, because those need JavaScript to open.

Motion: the hero rises in and sections fade and slide in on scroll, the feature cards one after another. With reduced motion all of it stands still.

## Deployment

Vercel builds the site from `main`, and a preview from every pull request. One-time setup by the owner:

1. On vercel.com, **Add New… → Project**, and import `ChamathDilshanC/serisara-web` (give Vercel access to that repository if it asks).
2. Framework preset **Next.js**; leave the build command, output directory and install command at their defaults. Root directory: the repository root.
3. No environment variable is needed. Once a domain exists, add `SITE_URL` (for example `https://serisara.lk`) for Production, so that canonical links, the sitemap and the social image use it.
4. **Deploy**. The first production address is shown on the project page.
5. Optional: **Settings → Domains** to add your own domain.

Until `SITE_URL` is set, absolute links use Vercel's production address (`VERCEL_PROJECT_PRODUCTION_URL`).

## Known behaviour

- An unknown language, such as `/privacy/fr`, shows the 404 page with `noindex`, but answers with status 200. With Cache Components, Next.js streams such pages and sends the status before the page knows it is missing (see `node_modules/next/dist/docs/app/api-reference/file-conventions/route-segment-config/dynamicParams.md`). Every other unknown address answers 404.
- Lighthouse 12 on the production build on a laptop, 2026-12-22: desktop 99 performance, 100 accessibility, 100 best practices, 100 SEO; mobile 60 to 65 performance, 100 for the rest. The mobile score is a simulation; in Chrome at four times slower CPU, the home page blocked the main thread about as long as the plain privacy page (about 0.55 seconds). Measure again on the Vercel address with PageSpeed Insights.

## Documentation

| Document                                       | Content                            |
| ---------------------------------------------- | ---------------------------------- |
| [AGENTS.md](AGENTS.md)                         | Rules for people and coding agents |
| [docs/QUALITY_GATES.md](docs/QUALITY_GATES.md) | Checks and their commands          |
| [CHANGELOG.md](CHANGELOG.md)                   | Changes                            |
