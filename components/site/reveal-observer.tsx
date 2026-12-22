"use client";
/**
 * @file reveal-observer.tsx
 * @description Lets elements with `data-reveal` fade and slide in when they scroll into
 *   view. The page is complete without it: the hidden state only applies once this
 *   component has run, and never with reduced motion (see globals.css).
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/site
 */
import { useEffect } from "react";

const READY_CLASS = "reveal-ready";

/** Watches every `[data-reveal]` element of the page once. Renders nothing. */
export function RevealObserver() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    // What is already on screen stays as it is, so nothing visible blinks.
    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.dataset.shown = "";
      }
    }
    document.documentElement.classList.add(READY_CLASS);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = "";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    for (const element of elements) {
      if (!("shown" in element.dataset)) observer.observe(element);
    }
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove(READY_CLASS);
    };
  }, []);

  return null;
}
