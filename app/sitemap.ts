/**
 * @file sitemap.ts
 * @description The sitemap. Legal texts are left out while they are drafts, because
 *   their pages ask search engines not to index them.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app
 */
import type { MetadataRoute } from "next";

import { LANGUAGES, renderLegal } from "@/lib/legal";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const legal = (["privacy", "terms"] as const).flatMap((document) =>
    LANGUAGES.filter((language) => !renderLegal(document, language).isDraft).map(
      (language) => new URL(language === "en" ? `/${document}` : `/${document}/${language}`, base),
    ),
  );
  return [new URL("/", base), ...legal].map((url) => ({ url: url.toString() }));
}
