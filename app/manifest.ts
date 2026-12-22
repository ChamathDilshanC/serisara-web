/**
 * @file manifest.ts
 * @description The web app manifest, so that the site has the right name and icon when it
 *   is added to a home screen.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app
 */
import type { MetadataRoute } from "next";

import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#1B1B1B",
    theme_color: "#1B1B1B",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
