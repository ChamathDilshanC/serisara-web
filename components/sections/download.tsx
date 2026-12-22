/**
 * @file download.tsx
 * @description Where the app will be. There is no store listing yet, so this says so
 *   instead of linking to one; it collects no addresses.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import { Smartphone } from "lucide-react";

import { Mark } from "@/components/brand/logo";

const STORES = [
  { name: "App Store", platform: "iPhone" },
  { name: "Google Play", platform: "Android" },
];

export function Download() {
  return (
    <section id="download" aria-labelledby="download-title" className="bg-white pb-24 sm:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-7 py-16 text-white sm:px-14 sm:py-20"
        >
          <Mark
            label=""
            className="absolute -right-16 -bottom-24 -z-10 size-[26rem] text-ink-soft sm:-right-8"
          />
          <p className="inline-flex items-center gap-2 text-sm text-white/80">
            <span aria-hidden className="size-2 rounded-full bg-stop" />
            Coming soon
          </p>
          <h2 id="download-title" className="mt-4 max-w-xl text-4xl tracking-tight sm:text-5xl">
            Your next trip starts here
          </h2>
          <p className="mt-4 max-w-lg text-lg text-white/80">
            Serisara is being tested now. It will come to iPhone and Android.
          </p>
          <ul className="mt-10 flex flex-wrap gap-3">
            {STORES.map(({ name, platform }) => (
              <li
                key={name}
                className="inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-white/5 px-5 py-3"
              >
                <Smartphone aria-hidden className="size-6" />
                <span className="leading-tight">
                  <span className="block text-xs text-white/70">Soon on {platform}</span>
                  <span className="block font-medium">{name}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
