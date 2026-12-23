# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Nothing has been released yet.

## [Unreleased]

### Changed

- The brand palette chosen on 2026-12-23, as in the app: white surfaces with cool blue containers, buttons and links in #1D6FF4, the deep blue #1B4EF5 on blue containers and the blossom pink #F4CEFF for chosen states. Blue text, such as links, outlined buttons and the small headings above sections, uses the deep blue #1B4EF5, because #1D6FF4 reaches 4.5:1 only on white. The browser's theme colour is white. The hero shows new screenshots of the app in these colours, with its morphing place cards.
- Material 3 look, chosen on 2026-12-23: the site is built with MUI instead of Tailwind CSS and shadcn/ui, with tonal surfaces, pill buttons, Material icons and colour roles made from the brand blue, shared with the app. The middle phone of the hero no longer floats.
- Headings use Plus Jakarta Sans instead of Montserrat; the text stays Inter. The wordmark of the logo is unchanged.
- New look, as approved on 2026-12-22: a light day sky with frosted glass in the hero, a blue sky card for the weather, numbered steps, a night sky for the download band and a light header and footer. The hero shows new screenshots of the redesigned app: home, the weather and a route.
- Headings use Montserrat and the text Inter, with Noto Sans Sinhala and Noto Sans Tamil for those scripts, all served by the site itself. The wordmark of the logo is redrawn in Montserrat, and the social image is new.
- The FAQ uses native disclosures, which open without JavaScript.
- Links and focus rings are blue (#1E5FBF) instead of red, which is for accents only.

### Removed

- Tailwind CSS, shadcn/ui, Base UI, class-variance-authority, `cn`, tw-animate-css and lucide-react, replaced by MUI and its icons.
- The Company font. It was under a commercial licence; it remains in the Git history of this private repository.
- The carousel of screens, which the new design does not have, with its five extra screenshots and the accordion component.

### Added

- The product website: a home page with the features of the app, how it works, a carousel of its screens, questions and answers, and a "coming soon" section.
- The terms of use and the privacy policy in English, Sinhala and Tamil, from the backend's texts, marked as drafts.
- A 404 page, sitemap, robots.txt, web manifest, icons and a social image.
- Security headers, end-to-end and accessibility tests, and CI.
