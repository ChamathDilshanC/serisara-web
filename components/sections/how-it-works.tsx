/**
 * @file how-it-works.tsx
 * @description Four steps from an idea to the road, as stops along a road that draws
 *   itself when it comes into view.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CSSProperties } from "react";

import { STOP_RED } from "@/components/brand/logo";

const STEPS = [
  {
    title: "Find places",
    text: "Search by name, or explore what is around you or a town you will pass.",
  },
  {
    title: "Build the trip",
    text: "Add places as stops, put them in order and say how long you stay.",
  },
  {
    title: "Check the day",
    text: "Pick when you leave. See when you reach each stop and the weather then.",
  },
  {
    title: "Go",
    text: "Open the route in Google Maps or Waze, and enjoy the drive.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="overflow-hidden bg-soft py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            How it works
          </p>
          <h2 id="how-title" className="mt-3 text-4xl tracking-tight sm:text-5xl">
            From an idea to the road in four stops
          </h2>
        </div>

        <div data-reveal className="relative mt-16">
          <svg
            aria-hidden
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="road-wipe absolute top-0 left-0 hidden h-14 w-full md:block"
          >
            <path
              pathLength={1}
              d="M20 30 C 140 -10, 230 70, 375 30 S 610 -10, 625 30 S 860 70, 980 30"
              fill="none"
              stroke="var(--ink)"
              strokeOpacity="0.25"
              strokeWidth="3"
              strokeDasharray="0.012 0.012"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                data-reveal
                style={{ "--reveal-delay": `${150 + index * 150}ms` } as CSSProperties}
                className="relative pl-16 md:pl-0"
              >
                <span
                  className="absolute top-0 left-0 grid size-14 place-items-center rounded-full border-4 border-soft font-heading text-xl text-white md:relative"
                  style={{ backgroundColor: index === STEPS.length - 1 ? STOP_RED : "var(--ink)" }}
                  aria-hidden
                >
                  {index + 1}
                </span>
                <h3 className="text-2xl md:mt-6">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
