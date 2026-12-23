/**
 * @file site.spec.ts
 * @description End-to-end tests of the website: content, fonts, motion, the legal pages,
 *   accessibility with axe, security headers and the files for search engines.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module tests
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, type Page, test } from "@playwright/test";

const API_ORIGIN = "https://serisara-backend.vercel.app";

/** Fails the test on any error in the console, such as a blocked script or a broken image. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
}

test.describe("home page", () => {
  test("shows every section without errors", async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Plan your trip around Sri Lanka, stop by stop.",
      }),
    ).toBeVisible();
    for (const name of [
      "Everything for the road, and calm to look at.",
      "Four steps to a good day out.",
      "Good to know",
      "Coming to the App Store and Google Play.",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
    }
    await expect(page.getByRole("link", { name: "© OpenStreetMap contributors" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Powered by Geoapify" })).toBeVisible();
    await expect(page.getByRole("link", { name: "MET Norway" })).toBeVisible();
    await expect(page.getByRole("link", { name: "CC BY 4.0" })).toBeVisible();
    await page.waitForLoadState("networkidle");
    expect(errors).toEqual([]);
  });

  test("has no accessibility violations", async ({ page }) => {
    await page.goto("/");
    // Everything that comes in on scroll must be checked in its final state.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expectAccessible(page);
  });

  test("keeps content visible without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Good to know" })).toBeVisible();
    // The answers are native disclosures, so they open without JavaScript too.
    await page.getByText("Do I need an account?").click();
    await expect(
      page.getByText("You can look around, explore and plan without one."),
    ).toBeVisible();
    await context.close();
  });

  test("does not scroll sideways", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBe(0);
  });

  test("shows the first answer and opens and closes the others", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Serisara is being tested now. It will come")).toBeVisible();
    const answer = page.getByText("You can look around, explore and plan without one.");
    await expect(answer).toBeHidden();
    await page.getByText("Do I need an account?").click();
    await expect(answer).toBeVisible();
    await page.getByText("Do I need an account?").click();
    await expect(answer).toBeHidden();
  });

  test("shows real screenshots of the app in the hero", async ({ page }) => {
    await page.goto("/");
    for (const alt of [/^Home screen of Serisara/, /^The weather at Diyaluma Falls/, /^A route/]) {
      const image = page.getByRole("img", { name: alt });
      await expect(image).toBeVisible();
      // A broken file would leave the picture empty.
      await expect
        .poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth))
        .toBeGreaterThan(0);
    }
  });

  test("draws Sinhala and Tamil with Noto and headings with Plus Jakarta Sans", async ({
    page,
  }) => {
    await page.goto("/");
    const family = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((element) => getComputedStyle(element).fontFamily);
    expect(await family("h1")).toMatch(/^"?Plus Jakarta Sans/);
    expect(await family("body")).toMatch(/^"?Inter/);
    expect(await family('li[lang="si"]')).toContain("Noto Sans Sinhala");
    expect(await family('li[lang="ta"]')).toContain("Noto Sans Tamil");
    await page.evaluate(() => document.fonts.ready);
    const loaded = await page.evaluate(() =>
      [...document.fonts].filter((font) => font.status === "loaded").map((font) => font.family),
    );
    expect(loaded.join(",")).toMatch(/Noto Sans Sinhala/);
    expect(loaded.join(",")).toMatch(/Noto Sans Tamil/);
    expect(loaded.join(",")).not.toMatch(/Company|Montserrat/i);
  });

  test("stands still with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const animations = await page.evaluate(() =>
      document.getAnimations().map((animation) => (animation as CSSAnimation).animationName),
    );
    expect(animations).toEqual([]);
  });
});

test.describe("legal pages", () => {
  test("marks a draft and keeps it out of search engines", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeVisible();
    await expect(page.getByRole("note")).toHaveText("Draft, not yet reviewed.");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("links account deletion to the API in the page's language", async ({ page }) => {
    await page.goto("/terms/ta");
    await expect(page.getByRole("article")).toHaveAttribute("lang", "ta");
    await expect(
      page.locator(`article a[href="${API_ORIGIN}/account/delete?lang=ta"]`),
    ).toHaveCount(1);
  });

  test("switches the language", async ({ page }) => {
    await page.goto("/privacy");
    await page
      .getByRole("navigation", { name: "Language" })
      .getByRole("link", { name: "සිංහල" })
      .click();
    await expect(page).toHaveURL(/\/privacy\/si$/);
    // The page before stays in the document, hidden, so look at the visible one only.
    await expect(page.getByRole("article")).toHaveAttribute("lang", "si");
  });

  for (const path of ["/privacy", "/terms/si", "/privacy/ta"]) {
    test(`has no accessibility violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      await expectAccessible(page);
    });
  }
});

test.describe("everything else", () => {
  test("shows the 404 page for an unknown address", async ({ page }) => {
    const response = await page.goto("/no-such-page");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "This road ends here" })).toBeVisible();
    await expectAccessible(page);
  });

  test("shows the 404 page for an unknown language", async ({ page }) => {
    await page.goto("/privacy/fr");
    await expect(page.getByRole("heading", { name: "This road ends here" })).toBeVisible();
  });

  test("sends the security headers", async ({ request }) => {
    const response = await request.get("/");
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });

  test("lists only finished pages in the sitemap", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("<loc>");
    expect(sitemap).not.toContain("/privacy");
    expect(sitemap).not.toContain("/terms");
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
  });

  test("has the social image and the icons", async ({ request }) => {
    for (const path of [
      "/opengraph-image.png",
      "/icon.svg",
      "/apple-icon.png",
      "/favicon.ico",
      "/manifest.webmanifest",
    ]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });
});
