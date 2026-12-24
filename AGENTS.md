# AGENTS.md: Serisara - සැරිසරා website

Rules for working in `serisara-web`, the product website. The canonical policy is the main repository's [AGENTS.md](https://github.com/ChamathDilshanC/serisara/blob/main/AGENTS.md) (locally `../../AGENTS.md` when this repository is checked out as a submodule). Read it first: classification, branching, source headers, documentation synchronization, commits, pull requests, branch preservation, authorship, prohibited operations, Definition of Done and reporting all apply here unchanged. If you cannot open it, follow the essentials below and say so in your report.

## Essentials if the main policy is unavailable

- One branch per task: `<type>/<kebab-case>`. Never commit to `main`, force-push, rewrite history or delete a branch, before or after merging.
- Conventional Commits. Author is ChamathDilshanC with a confirmed email, set with `git config --local`. No co-author trailers, generated-by text or tool names.
- Stage explicit paths; never `git add .` or `git add -A`.
- Docs change in the same pull request as the code. Merge with `gh pr merge <n> --merge --delete-branch=false` after CI passes.
- Never commit secrets. Do not change the Vercel project, its domains or its settings without explicit authorization. A Brand Book is created only on explicit request.

## Required reading

1. Main `AGENTS.md`, then this file
2. [README.md](README.md)
3. The main repository's `docs/BRAND.md` before any visual change
4. [docs/QUALITY_GATES.md](docs/QUALITY_GATES.md)
5. The Next.js guide for the API you touch, in `node_modules/next/dist/docs/`. This version differs from older ones; see the block at the end of this file

## Boundaries

| Path                   | Responsibility                                | Must not                                                        |
| ---------------------- | --------------------------------------------- | --------------------------------------------------------------- |
| `app/`                 | Routes, metadata, fonts, global styles        | Hold page content beyond composing sections                     |
| `components/sections/` | The sections of the home page and their texts | Fetch data                                                      |
| `components/site/`     | Header, footer, phone frame, reveal on scroll | Know about one section's content                                |
| `components/brand/`    | The logo as inline SVG                        | Redraw it: the shapes come from `brand/` of the main repository |
| `components/legal/`    | The legal pages                               | Change legal wording                                            |
| `theme/`               | Material 3 colour roles, MUI theme, provider  | Drift from the app's colour roles in `src/theme/tokens.js`      |
| `content/legal.json`   | Copy of the backend's legal texts             | Be edited by hand: run `npm run legal:sync`                     |
| `assets/screens/`      | Screenshots of the app                        | Show real people's data                                         |

## Rules

- **No analytics, tracking, cookies, forms or third-party scripts.** The site collects nothing. Adding any of these needs the owner's decision and a change of the privacy policy first.
- Every claim about the app matches what the app does today. Check the status table of the app's README before writing one.
- Keep the credits of OpenStreetMap, Geoapify and MET Norway in the footer.
- The legal texts are edited in the backend only. A draft keeps its note and stays out of search engines.
- Build the UI with MUI components and the theme in `theme/`; do not add another component or styling library. Pages must stay complete without JavaScript, so prefer native elements (such as `<details>`) over MUI components that only work after hydration.
- Fonts come from Google Fonts through `next/font/google` (Plus Jakarta Sans, Inter, Noto Sans Sinhala, Noto Sans Tamil), all under the SIL Open Font License. Load only the weights the pages use.
- Motion respects `prefers-reduced-motion`, and every page is complete without JavaScript.
- Colour contrast meets WCAG AA. The stop red (#E5383B) is for dots and accents, never for text.
- Claim a visual check only for a browser and size it was really done in.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
