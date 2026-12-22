/**
 * @file hero.tsx
 * @description The first screen of the home page: what Serisara is, and three phones in
 *   front of the hairpin road of the logo.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import Link from "next/link";
import { ArrowDown } from "lucide-react";

import { ROAD_PATH, STOP_RED } from "@/components/brand/logo";
import { SCREENS } from "@/components/sections/screens";
import { Phone } from "@/components/site/phone";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-16 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-14 pb-0 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:pt-20">
        <div className="max-w-xl lg:pb-28">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/85">
            <span aria-hidden className="size-2 rounded-full bg-stop" />
            Travel guide and trip planner for Sri Lanka
          </p>
          <h1 className="mt-6 text-[clamp(2.5rem,6vw,4.25rem)] leading-[1.02] tracking-tight">
            Plan your trip around Sri Lanka, stop by stop.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-white/80">
            Find places nearby, see when you arrive at each stop and what the weather will be, then
            go there with Google Maps or Waze.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href="#download"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-medium text-ink transition-transform hover:scale-[1.03] motion-reduce:transition-none"
            >
              Coming to iPhone and Android
            </Link>
            <Link
              href="#screens"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-6 font-medium transition-colors hover:border-white hover:bg-white/10"
            >
              See the app
              <ArrowDown aria-hidden className="size-4" />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto h-[min(520px,118vw)] w-full max-w-[560px] sm:h-[600px] lg:h-[640px]">
          <BackgroundRoad />
          <div className="rise absolute top-[14%] left-[2%] w-[42%] -rotate-[8deg] [--rise-delay:150ms] sm:left-[4%]">
            <Phone {...SCREENS.home} sizes="(min-width: 1024px) 230px, 42vw" />
          </div>
          <div className="rise absolute top-[14%] right-[2%] w-[42%] rotate-[8deg] [--rise-delay:300ms] sm:right-[4%]">
            <Phone {...SCREENS.explore} sizes="(min-width: 1024px) 230px, 42vw" />
          </div>
          <div className="rise absolute top-0 left-1/4 z-10 w-1/2">
            <Phone {...SCREENS.route} sizes="(min-width: 1024px) 280px, 50vw" preload />
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
      />
    </section>
  );
}

/** The road of the logo, large and dim behind the phones, with a pulsing stop. */
function BackgroundRoad() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="absolute top-[-6%] left-1/2 -z-10 h-[108%] w-auto -translate-x-1/2"
    >
      <path d={ROAD_PATH} fill="#242424" />
      <path
        className="road-draw"
        pathLength={1}
        d="M52 20H32A15 15 0 0 0 32 50H68A15 15 0 0 1 68 80H21"
        fill="none"
        stroke="#3d3d3d"
        strokeWidth="0.5"
        strokeLinecap="round"
      />
      <circle className="stop-pulse" cx="79" cy="20" r="11" fill={STOP_RED} />
      <circle cx="79" cy="20" r="11" fill={STOP_RED} />
    </svg>
  );
}
