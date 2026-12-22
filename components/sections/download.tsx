/**
 * @file download.tsx
 * @description Where the app will be, on a night sky. There is no store listing yet, so this
 *   says so instead of linking to one; it collects no addresses.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
const STORES = ["App Store", "Google Play"];

export function Download() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="mx-auto max-w-[75rem] px-[clamp(1.25rem,5vw,3rem)] pt-16 pb-20"
    >
      <div
        data-reveal
        className="relative isolate overflow-hidden rounded-band bg-[linear-gradient(160deg,#0a1330_0%,#18285a_55%,#2e3f7a_100%)] p-[clamp(2rem,6vw,4rem)] text-white"
      >
        <NightSky />
        <div className="max-w-[38.75rem]">
          <h2 id="download-title" className="text-[clamp(1.875rem,4vw,2.875rem)] leading-[1.12]">
            Coming to the App Store and Google Play.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-night-text">
            Serisara is being tested now. This page will say when you can download it.
          </p>
          <ul className="mt-7 flex flex-wrap gap-3">
            {STORES.map((store) => (
              <li
                key={store}
                className="glass-dark inline-flex h-13 items-center rounded-full px-6 font-semibold"
              >
                {store} · soon
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * A few stars and the moon. Narrow screens leave them out: there the stars land beside the
 * heading and read as stray full stops.
 */
function NightSky() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 -z-10 hidden size-full opacity-80 sm:block"
    >
      <g fill="#ffffff">
        <circle cx="40" cy="40" r="1.4" />
        <circle cx="120" cy="22" r="1" />
        <circle cx="300" cy="30" r="1.6" />
        <circle cx="360" cy="90" r="1" />
        <circle cx="220" cy="60" r="1.2" />
      </g>
      <path d="M330 34a26 26 0 1 0 18 42 22 22 0 0 1-18-42Z" fill="#e6ecff" opacity="0.9" />
    </svg>
  );
}
