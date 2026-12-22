/**
 * @file not-found.tsx
 * @description The page for an address that does not exist: a road that ends.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app
 */
import type { Metadata } from "next";
import Link from "next/link";

import { Mark } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex min-h-[80dvh] flex-col items-center justify-center bg-ink px-5 pt-16 text-center text-white"
    >
      <Mark label="" className="size-24 text-white/20" />
      <p className="mt-8 text-sm font-semibold tracking-widest text-white/70 uppercase">404</p>
      <h1 className="mt-3 text-4xl tracking-tight sm:text-5xl">This road ends here</h1>
      <p className="mt-4 max-w-md text-white/80">
        The page you are looking for does not exist, or it has moved.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-white px-6 font-medium text-ink transition-transform hover:scale-[1.03] motion-reduce:transition-none"
      >
        Back to the start
      </Link>
    </main>
  );
}
