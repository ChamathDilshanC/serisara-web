/**
 * @file screens-section.tsx
 * @description The screens of the app in a carousel of phones.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import { CAROUSEL } from "@/components/sections/screens";
import { PhoneCarousel } from "@/components/site/phone-carousel";

export function ScreensSection() {
  return (
    <section
      id="screens"
      aria-labelledby="screens-title"
      className="overflow-hidden bg-ink py-24 text-white sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-widest text-white/70 uppercase">Screens</p>
          <h2 id="screens-title" className="mt-3 text-4xl tracking-tight sm:text-5xl">
            A closer look
          </h2>
          <p className="mt-4 text-white/75">A test version of the app, with sample data.</p>
        </div>
        <div data-reveal className="mt-14">
          <PhoneCarousel slides={CAROUSEL} label="Screens of the app" />
        </div>
      </div>
    </section>
  );
}
