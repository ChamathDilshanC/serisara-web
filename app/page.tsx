/**
 * @file page.tsx
 * @description The home page: what Serisara does, how it works, its screens, answers to
 *   common questions and when it comes out.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app
 */
import { Download } from "@/components/sections/download";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { ScreensSection } from "@/components/sections/screens-section";
import { RevealObserver } from "@/components/site/reveal-observer";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Features />
      <HowItWorks />
      <ScreensSection />
      <Faq />
      <Download />
      <RevealObserver />
    </main>
  );
}
