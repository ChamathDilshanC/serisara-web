/**
 * @file header.tsx
 * @description The bar at the top of every page: the logo, links to the sections of the
 *   home page and a skip link for keyboard users. It lies over the top of the page, so the
 *   sky of the hero runs behind it.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/site
 */
import Link from "next/link";

import { Logo } from "@/components/brand/logo";

const SECTIONS = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "Questions" },
];

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-full bg-white px-4 py-3 text-sm font-medium text-ink shadow-lg focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-20 max-w-[75rem] items-center justify-between gap-4 px-[clamp(1.25rem,5vw,3rem)]">
          <Link href="/" className="-m-2 p-2" aria-label="Serisara, home">
            <Logo label="" className="h-7 w-auto text-ink" />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-7">
            <ul className="hidden items-center gap-7 md:flex">
              {SECTIONS.map((section) => (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-nav transition-colors hover:text-action"
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/#download"
              className="inline-flex h-11 items-center rounded-full bg-ink px-[1.125rem] text-[0.9375rem] font-semibold text-white transition-transform hover:scale-[1.03] motion-reduce:transition-none"
            >
              Get the app
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
