/**
 * @file features.tsx
 * @description What the app does, as four cards that come in one after another, and a band
 *   that shows the three languages. Every claim matches what the app does today; see the
 *   status table of the app's README.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CSSProperties, ReactNode } from "react";
import { Compass, Navigation, Sun, WifiOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface Feature {
  icon: ReactNode;
  title: string;
  text: string;
  /** Draw the card on the blue day sky of the app's weather screen. */
  isSky?: boolean;
}

const FEATURES: Feature[] = [
  {
    icon: <Compass />,
    title: "Explore nearby",
    text: "See what is around you or around any town, within 5 to 50 km: attractions, parks and nature, museums and heritage.",
  },
  {
    icon: <Sun />,
    title: "Weather at every stop",
    text: "The forecast for the hour you arrive, not just for today.",
    isSky: true,
  },
  {
    icon: <Navigation />,
    title: "Go with Google Maps or Waze",
    text: "When it is time to leave, open the route in the app you already navigate with.",
  },
  {
    icon: <WifiOff />,
    title: "Works without a signal",
    text: "Saved trips, saved places and offline guides open in the hills too. Only a new route needs a connection.",
  },
];

/** "Explore Sri Lanka" as the home screen of the app says it in each language. */
const LANGUAGES = [
  { lang: "en", text: "Explore Sri Lanka" },
  { lang: "si", text: "ශ්‍රී ලංකාව ගවේෂණය කරන්න" },
  { lang: "ta", text: "இலங்கையை ஆராயுங்கள்" },
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="mx-auto max-w-[75rem] px-[clamp(1.25rem,5vw,3rem)] pt-24 pb-10"
    >
      <div data-reveal>
        <p className="eyebrow">What it does</p>
        <h2 id="features-title" className="section-title max-w-[45rem]">
          Everything for the road, and calm to look at.
        </h2>
      </div>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, index) => (
          <li
            key={feature.title}
            data-reveal
            style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            className={cn(
              "rounded-card p-7",
              feature.isSky
                ? "bg-[linear-gradient(160deg,#1257b4,#1e5fbf_60%,#2a6bc6)] text-white"
                : "border border-line bg-[linear-gradient(180deg,var(--sky-wash),#ffffff)]",
            )}
          >
            <span
              className={cn(
                "grid size-13 place-items-center rounded-2xl [&_svg]:size-6.5",
                feature.isSky ? "bg-white/20 text-white" : "bg-sky text-action",
              )}
            >
              {feature.icon}
            </span>
            <h3 className="mt-5 text-[1.3125rem] font-semibold tracking-[-0.01em]">
              {feature.title}
            </h3>
            <p className={cn("mt-2.5 leading-relaxed", !feature.isSky && "text-body")}>
              {feature.text}
            </p>
          </li>
        ))}
      </ul>

      <div
        data-reveal
        className="glass mt-5 flex flex-wrap items-center justify-between gap-6 rounded-card bg-[linear-gradient(90deg,var(--sky),#ffffff)] p-7 shadow-[0_18px_40px_rgb(28_58_92/0.1)]"
      >
        <p className="flex-[1_1_16rem] font-heading text-[1.3125rem] font-semibold tracking-[-0.01em]">
          Every screen in English, Sinhala and Tamil.
        </p>
        <ul className="flex flex-wrap gap-2.5 text-[1.0625rem]">
          {LANGUAGES.map(({ lang, text }) => (
            <li key={lang} lang={lang} className="glass rounded-full px-4.5 py-2.5">
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
