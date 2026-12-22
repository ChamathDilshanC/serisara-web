# Quality gates

**Implemented** in `.github/workflows/ci.yml`. Run them from the repository root before every push; CI runs the same commands.

| Gate        | Command                            | Threshold                                                                                                                                                                                     |
| ----------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Install     | `npm ci`                           | Lockfile current                                                                                                                                                                              |
| Format      | `npm run format:check`             | No differences                                                                                                                                                                                |
| Lint        | `npm run lint`                     | No errors or warnings                                                                                                                                                                         |
| Types       | `npm run typecheck`                | No errors, strict                                                                                                                                                                             |
| Build       | `npm run build`                    | Every page prerendered                                                                                                                                                                        |
| End-to-end  | `npm run test:e2e` after the build | All pass in Chromium, at desktop and phone size. They include axe (WCAG 2.2 AA rules), the FAQ, the fonts, reduced motion, the legal pages, the 404 page, security headers, sitemap and icons |
| Secrets     | Gitleaks on the full history       | No finding                                                                                                                                                                                    |
| Legal texts | `npm run legal:check`              | `content/legal.json` matches the backend. Runs in the main repository's contract workflow, because this CI cannot read the private backend                                                    |

Locally, `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` uses an installed Chrome instead of downloading Playwright's Chromium (`npx playwright install chromium`).

A pull request merges only when every job passes on its latest commit.

Lighthouse is run by hand after visual changes; see the README for the last result.
