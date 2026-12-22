/**
 * @file how-it-works.tsx
 * @description Four steps from an idea to the road. The last one carries the red of the
 *   stop in the logo.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Find places",
    text: "Search by name, or explore what is around you or a town you will pass.",
  },
  {
    title: "Add your stops",
    text: "Add places as stops, put them in order and say how long you stay.",
  },
  {
    title: "See your day",
    text: "Pick when you leave. See when you reach each stop and the weather then.",
  },
  {
    title: "Drive",
    text: "Open the route in Google Maps or Waze, and enjoy the drive.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="mx-auto max-w-[75rem] px-[clamp(1.25rem,5vw,3rem)] pt-20 pb-10"
    >
      <div data-reveal>
        <p className="eyebrow">How it works</p>
        <h2 id="how-title" className="section-title">
          Four steps to a good day out.
        </h2>
      </div>

      <ol className="mt-11 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            data-reveal
            style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
            className="min-w-0"
          >
            {/*
              Bold at 19 px is large text for WCAG, which needs 3:1. White on the stop red is
              4.2:1, so the last number keeps enough contrast too.
            */}
            <span
              aria-hidden
              className={cn(
                "grid size-10 place-items-center rounded-full text-[1.1875rem] font-bold text-white",
                index === STEPS.length - 1 ? "bg-stop" : "bg-ink",
              )}
            >
              {index + 1}
            </span>
            <h3 className="mt-4.5 font-sans text-lg font-semibold tracking-normal">
              <span className="sr-only">Step {index + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 leading-relaxed text-body">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
