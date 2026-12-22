/**
 * @file header.tsx
 * @description The bar at the top of every page: the logo, links to the sections of the
 *   home page and a skip link for keyboard users.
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
  { href: "/#screens", label: "Screens" },
  { href: "/#faq", label: "FAQ" },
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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="-m-2 rounded-md p-2" aria-label="Serisara, home">
            <Logo label="" className="h-6 w-auto" />
          </Link>
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-1 text-sm text-white/80">
              {SECTIONS.map((section) => (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    className="rounded-full px-3 py-2 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href="/#download"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-medium text-ink transition-transform hover:scale-[1.03] motion-reduce:transition-none"
          >
            <span aria-hidden className="size-2 rounded-full bg-stop" />
            Coming soon
          </Link>
        </div>
      </header>
    </>
  );
}
