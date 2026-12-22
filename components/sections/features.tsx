/**
 * @file features.tsx
 * @description What the app does, as a grid of cards that come in one after another.
 *   Every claim matches what the app does today; see the status table of the app's README.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import type { CSSProperties, ReactNode } from "react";
import { CloudSun, Compass, Languages, Navigation, Route, WifiOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface Feature {
  icon: ReactNode;
  title: string;
  text: string;
  visual?: ReactNode;
  className?: string;
}

const FEATURES: Feature[] = [
  {
    icon: <Compass />,
    title: "Explore nearby",
    text: "See what is around you or around any town, within 5 to 50 km: attractions, parks and nature, museums and heritage. Places we chose and described ourselves come first.",
    visual: <Chips items={["5 km", "10 km", "25 km", "50 km"]} active={1} />,
    className: "md:col-span-2",
  },
  {
    icon: <CloudSun />,
    title: "Weather at every stop",
    text: "The forecast for the hour you arrive, not just for today.",
    visual: <Forecast />,
  },
  {
    icon: <Route />,
    title: "A plan for the day",
    text: "Put your stops in order, say how long you stay at each and when you leave. Serisara works out when you arrive, by car, motorbike, bicycle or on foot.",
    visual: <Timeline />,
    className: "md:row-span-2",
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
  {
    icon: <Languages />,
    title: "In your language",
    text: "Every screen in English, Sinhala and Tamil.",
    visual: <Chips items={["English", "සිංහල", "தமிழ்"]} langs={["en", "si", "ta"]} active={0} />,
    className: "md:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            Features
          </p>
          <h2 id="features-title" className="mt-3 text-4xl tracking-tight sm:text-5xl">
            Everything a day on the road needs
          </h2>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
              className={cn(
                "group flex flex-col rounded-3xl bg-soft p-7 transition-[box-shadow,background-color] duration-300 hover:bg-white hover:shadow-[0_20px_50px_-20px_rgb(0_0_0/0.25),inset_0_0_0_1px_var(--border)]",
                feature.className,
              )}
            >
              <span className="grid size-11 place-items-center rounded-2xl bg-ink text-white transition-transform duration-300 group-hover:-rotate-6 motion-reduce:transition-none [&_svg]:size-5">
                {feature.icon}
              </span>
              <h3 className="mt-6 text-2xl">{feature.title}</h3>
              <p className="mt-3 text-muted-foreground">{feature.text}</p>
              {feature.visual && <div className="mt-auto pt-7">{feature.visual}</div>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Chips({ items, active, langs }: { items: string[]; active: number; langs?: string[] }) {
  return (
    <div aria-hidden className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={item}
          lang={langs?.[index]}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-medium",
            index === active ? "bg-ink text-white" : "bg-white text-ink ring-1 ring-border",
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function Forecast() {
  const hours = [
    { time: "09:00", temp: 21 },
    { time: "10:00", temp: 22 },
    { time: "11:00", temp: 24 },
    { time: "12:00", temp: 26 },
  ];
  return (
    <div aria-hidden className="grid grid-cols-4 gap-2 text-center text-sm">
      {hours.map((hour, index) => (
        <div
          key={hour.time}
          className={cn(
            "rounded-2xl py-3",
            index === 2 ? "bg-sky text-ink" : "bg-white ring-1 ring-border",
          )}
        >
          <div className={cn("text-xs", index === 2 ? "text-ink" : "text-muted-foreground")}>
            {hour.time}
          </div>
          <div className="mt-1 font-semibold">{hour.temp}°</div>
        </div>
      ))}
    </div>
  );
}

function Timeline() {
  const stops = [
    { name: "Temple of the Tooth", time: "08:00" },
    { name: "Hanthana Range", time: "08:10" },
    { name: "Arthur's Seat", time: "12:20" },
  ];
  return (
    <ol aria-hidden className="relative space-y-5 border-l-2 border-dashed border-ink/20 pl-6">
      {stops.map((stop, index) => (
        <li key={stop.name} className="relative">
          <span
            className={cn(
              "absolute top-1 -left-[33px] size-4 rounded-full border-4 border-soft group-hover:border-white",
              index === stops.length - 1 ? "bg-stop" : "bg-ink",
            )}
          />
          <div className="font-medium">{stop.name}</div>
          <div className="text-sm text-muted-foreground">Arrive {stop.time}</div>
        </li>
      ))}
    </ol>
  );
}
