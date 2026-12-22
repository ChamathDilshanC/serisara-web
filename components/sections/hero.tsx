/**
 * @file hero.tsx
 * @description The first screen of the home page on a light day sky: what Serisara is, and
 *   three phones with the home screen, the weather and a route.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CSSProperties } from "react";
import Link from "next/link";

import { ROAD_PATH } from "@/components/brand/logo";
import { SCREENS } from "@/components/sections/screens";
import { Phone } from "@/components/site/phone";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,var(--sky-top)_0%,var(--sky)_45%,#ffffff_100%)] pt-20">
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        className="absolute -top-40 -right-56 -z-10 size-[47.5rem] opacity-45"
      >
        <path d={ROAD_PATH} fill="#ffffff" />
      </svg>

      <div className="mx-auto flex max-w-[75rem] flex-wrap items-center gap-10 px-[clamp(1.25rem,5vw,3rem)] pt-[clamp(1.5rem,6vw,4.5rem)] pb-24">
        <div className="rise min-w-0 flex-[1_1_27.5rem]">
          <p className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium">
            <span aria-hidden className="size-2 rounded-full bg-stop" />
            Travel guide and trip planner for Sri Lanka
          </p>
          <h1 className="mt-5.5 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.05]">
            Plan your trip around Sri Lanka, stop by stop.
          </h1>
          <p className="mt-5.5 max-w-[32.5rem] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed text-body">
            Find places nearby, see when you arrive at each stop and what the weather will be, then
            go there with Google Maps or Waze.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#download"
              className="inline-flex h-13 items-center rounded-full bg-ink px-6 font-semibold text-white transition-transform hover:scale-[1.03] motion-reduce:transition-none"
            >
              Coming to iPhone and Android
            </Link>
            <Link
              href="#how-it-works"
              className="glass inline-flex h-13 items-center rounded-full px-6 font-semibold transition-colors hover:bg-white"
            >
              See how it works
            </Link>
          </div>
          <p className="mt-7 text-[0.9375rem] text-muted-foreground">
            English · <span lang="si">සිංහල</span> · <span lang="ta">தமிழ்</span>
          </p>
        </div>

        <div
          className="rise relative mx-auto aspect-[56/60] w-full max-w-[35rem] min-w-0 flex-[1_1_28.75rem]"
          style={{ "--rise-delay": "120ms" } as CSSProperties}
        >
          <div className="absolute top-[11.5%] left-0 w-[41%] -rotate-[7deg]">
            <Phone {...SCREENS.home} sizes="(min-width: 1024px) 230px, 41vw" />
          </div>
          <div className="absolute top-[11.5%] right-0 w-[41%] rotate-[7deg]">
            <Phone {...SCREENS.route} sizes="(min-width: 1024px) 230px, 41vw" />
          </div>
          <div className="float absolute top-0 left-[29.5%] z-10 w-[41%]">
            <Phone {...SCREENS.weather} sizes="(min-width: 1024px) 230px, 41vw" preload />
          </div>
        </div>
      </div>
    </section>
  );
}
