/**
 * @file footer.tsx
 * @description The end of every page: legal links and the credits that the data sources
 *   ask for (OpenStreetMap, Geoapify, MET Norway).
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/site
 */
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { API_ORIGIN } from "@/lib/site";

const linkClass =
  "underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white";

export function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_1fr_1.4fr]">
        <div>
          <Logo label="Serisara" className="h-7 w-auto text-white" />
          <p className="mt-4 max-w-xs text-sm">A travel guide and trip planner for Sri Lanka.</p>
        </div>

        <nav aria-label="Legal">
          <h2 className="font-sans text-sm font-semibold text-white">Legal</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms of Use
              </Link>
            </li>
            <li>
              <a href={`${API_ORIGIN}/account/delete`} className={linkClass}>
                Delete your account
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold text-white">Credits</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              Places and routes:{" "}
              <a href="https://www.geoapify.com/" className={linkClass}>
                Powered by Geoapify
              </a>
              , map data{" "}
              <a href="https://www.openstreetmap.org/copyright" className={linkClass}>
                © OpenStreetMap contributors
              </a>
            </li>
            <li>
              Weather: data from{" "}
              <a href="https://www.met.no/en" className={linkClass}>
                MET Norway
              </a>
              , under{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" className={linkClass}>
                CC BY 4.0
              </a>
            </li>
            <li>
              Google Maps and Google Play are trademarks of Google LLC. Waze is a trademark of Waze
              Mobile Ltd. App Store is a service mark of Apple Inc.
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-white/70 sm:px-8">
          The screens show a test version of the app with sample data.
        </p>
      </div>
    </footer>
  );
}
