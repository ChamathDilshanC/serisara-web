/**
 * @file site.ts
 * @description Facts about the site that several pages need: its name, address and the
 *   public address of the Serisara API.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module lib
 */

export const SITE_NAME = "Serisara";

export const SITE_DESCRIPTION =
  "Plan your trip around Sri Lanka, stop by stop: places nearby, the weather at each stop, arrival times, and the way there in Google Maps or Waze.";

/** The public API. Its pages delete accounts, so the legal texts link to it. */
export const API_ORIGIN = "https://serisara-backend.vercel.app";

/**
 * Returns the address the site is published at, for canonical links, the sitemap and
 * social images.
 *
 * `SITE_URL` wins. Without it, Vercel's production address is used, and on a laptop
 * localhost. The value is read at build time.
 */
export function siteUrl(): URL {
  const configured = process.env.SITE_URL;
  if (configured) return new URL(configured);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}
