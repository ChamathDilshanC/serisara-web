/**
 * @file site.spec.ts
 * @description End-to-end tests of the website: content, the carousel, the legal pages,
 *   accessibility with axe, security headers and the files for search engines.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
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
      "Everything a day on the road needs",
      "From an idea to the road in four stops",
      "A closer look",
      "Good to know",
      "Your next trip starts here",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();
    }
    await expect(page.getByRole("link", { name: "© OpenStreetMap contributors" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Powered by Geoapify" })).toBeVisible();
    await expect(page.getByRole("link", { name: "MET Norway" })).toBeVisible();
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
    await context.close();
  });

  test("does not scroll sideways", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBe(0);
  });

  test("opens an answer of the FAQ", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Do I need an account?" }).click();
    await expect(
      page.getByText("You can look around, explore and plan without one."),
    ).toBeVisible();
  });
});

test.describe("screens carousel", () => {
  test("moves with the buttons, the dots and the arrow keys", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/#screens");
    const carousel = page.getByRole("region", { name: "Screens of the app" });
    const title = carousel.getByRole("heading", { level: 3 });
    await expect(title).toHaveText("Start with a place");

    await carousel.getByRole("button", { name: "Next screen" }).click();
    await expect(title).toHaveText("Explore nearby");
    await carousel.getByRole("button", { name: "Previous screen" }).click();
    await carousel.getByRole("button", { name: "Previous screen" }).click();
    await expect(title).toHaveText("தமிழில்");

    await carousel.getByRole("button", { name: "Show screen 4: Weather by the hour" }).click();
    await expect(title).toHaveText("Weather by the hour");
    await page.keyboard.press("ArrowRight");
    await expect(title).toHaveText("Plan the day");
  });

  test("shows only the current screen to assistive technology", async ({ page }) => {
    await page.goto("/#screens");
    const slides = page.locator('[aria-roledescription="slide"]');
    await expect(slides).toHaveCount(8);
    await expect(slides.and(page.locator(':not([aria-hidden="true"])'))).toHaveCount(1);
  });

  test("moves by itself until it is paused", async ({ page }) => {
    await page.clock.install();
    await page.goto("/#screens");
    const carousel = page.getByRole("region", { name: "Screens of the app" });
    const title = carousel.getByRole("heading", { level: 3 });
    // The pause button appears once the page is hydrated and the timer runs.
    await expect(carousel.getByRole("button", { name: "Pause the screens" })).toBeVisible();
    await page.mouse.move(0, 0);
    await page.clock.runFor(4600);
    await expect(title).toHaveText("Explore nearby");

    await carousel.getByRole("button", { name: "Pause the screens" }).click();
    await page.mouse.move(0, 0);
    await page.locator("body").focus();
    await page.clock.runFor(10_000);
    await expect(title).toHaveText("Explore nearby");
    await expect(carousel.getByRole("button", { name: "Play the screens" })).toBeVisible();
  });

  test("stands still with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install();
    await page.goto("/#screens");
    const carousel = page.getByRole("region", { name: "Screens of the app" });
    await page.clock.runFor(10_000);
    await expect(carousel.getByRole("heading", { level: 3 })).toHaveText("Start with a place");
    await expect(carousel.getByRole("button", { name: "Pause the screens" })).toHaveCount(0);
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
