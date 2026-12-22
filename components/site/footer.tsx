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
  "underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-action hover:decoration-action";

const navLinkClass =
  "inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-nav transition-colors hover:text-action";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[75rem] flex-wrap items-start justify-between gap-6 px-[clamp(1.25rem,5vw,3rem)] pt-9 pb-10">
        <div className="flex-[1_1_18.75rem]">
          <Link href="/" className="-m-2 inline-flex p-2" aria-label="Serisara, home">
            <Logo label="" className="h-6 w-auto text-ink" />
          </Link>
          <p className="mt-3.5 max-w-[27.5rem] text-sm leading-relaxed text-muted-foreground">
            Map data{" "}
            <a href="https://www.openstreetmap.org/copyright" className={linkClass}>
              © OpenStreetMap contributors
            </a>
            . Places and routes{" "}
            <a href="https://www.geoapify.com/" className={linkClass}>
              Powered by Geoapify
            </a>
            . Weather from{" "}
            <a href="https://www.met.no/en" className={linkClass}>
              MET Norway
            </a>
            , under{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/" className={linkClass}>
              CC BY 4.0
            </a>
            .
          </p>
        </div>

        <nav aria-label="Legal">
          <ul className="flex flex-wrap gap-x-6">
            <li>
              <Link href="/privacy" className={navLinkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={navLinkClass}>
                Terms of Use
              </Link>
            </li>
            <li>
              <a href={`${API_ORIGIN}/account/delete`} className={navLinkClass}>
                Delete your account
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-[75rem] space-y-1 px-[clamp(1.25rem,5vw,3rem)] py-6 text-xs leading-relaxed text-muted-foreground">
          <p>The screens show a test version of the app with sample data.</p>
          <p>
            Google Maps and Google Play are trademarks of Google LLC. Waze is a trademark of Waze
            Mobile Ltd. App Store is a service mark of Apple Inc.
          </p>
        </div>
      </div>
    </footer>
  );
}
