"use client";
/**
 * @file phone-carousel.tsx
 * @description Screens of the app as a row of phones: the current one in front, its
 *   neighbours turned away behind it. It moves on by itself until a visitor pauses it,
 *   points at it, focuses it or prefers reduced motion. Buttons, dots, the arrow keys and
 *   swiping move it too.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/site
 */
import type { StaticImageData } from "next/image";
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { Phone } from "@/components/site/phone";
import { cn } from "@/lib/utils";

export interface CarouselSlide {
  screen: StaticImageData;
  alt: string;
  title: string;
  /** Language of the title, where it is not English. */
  titleLang?: string;
  text: string;
  statusBar?: string;
}

/** Long enough to read a caption; WCAG 2.2.2 still needs the pause button. */
const INTERVAL_MS = 4500;
/** A swipe shorter than this is a tap. */
const SWIPE_PX = 40;
/** Phones further away than this from the current one are not drawn. */
const VISIBLE_RANGE = 2;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Whether the visitor asked for less motion; `true` on the server, the safe choice. */
function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

/** Signed distance from the current slide, the shorter way round. */
function offsetOf(index: number, current: number, count: number): number {
  let offset = (index - current + count) % count;
  if (offset > count / 2) offset -= count;
  return offset;
}

export function PhoneCarousel({ slides, label }: { slides: CarouselSlide[]; label: string }) {
  const count = slides.length;
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHeld, setIsHeld] = useState(false);
  // Announce a change only when the visitor caused it, never on the automatic turn.
  const [isAnnounced, setIsAnnounced] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();
  const swipeStart = useRef<number | null>(null);

  const isRunning = !isPaused && !isHeld && !prefersReducedMotion;

  const go = useCallback(
    (index: number) => {
      setIsAnnounced(true);
      setCurrent(((index % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setIsAnnounced(false);
        setCurrent((index) => (index + 1) % count);
      }
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isRunning, count]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") go(current - 1);
    else if (event.key === "ArrowRight") go(current + 1);
    else return;
    event.preventDefault();
  }

  function onPointerDown(event: PointerEvent) {
    swipeStart.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent) {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) >= SWIPE_PX) go(current + (distance < 0 ? 1 : -1));
  }

  const slide = slides[current];

  return (
    <section
      aria-roledescription="carousel"
      aria-label={label}
      className="flex flex-col items-center"
      onKeyDown={onKeyDown}
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHeld(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setIsHeld(false)}
      onFocus={() => setIsHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsHeld(false);
      }}
    >
      <div
        className="relative h-[min(560px,128vw)] w-full touch-pan-y select-none [perspective:1600px] sm:h-[600px]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        {slides.map((item, index) => {
          const offset = offsetOf(index, current, count);
          const distance = Math.abs(offset);
          const isCurrent = offset === 0;
          return (
            <div
              key={item.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${item.title}`}
              aria-hidden={!isCurrent}
              inert={!isCurrent}
              onClick={isCurrent ? undefined : () => go(index)}
              className={cn(
                "absolute top-0 left-1/2 w-[min(260px,58vw)] transition-[translate,scale,rotate,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none sm:w-[280px]",
                !isCurrent && "cursor-pointer",
              )}
              style={{
                translate: `calc(-50% + ${offset * 68}%) ${distance * 4}%`,
                scale: `${1 - distance * 0.14}`,
                rotate: `y ${offset * -14}deg`,
                opacity: distance > VISIBLE_RANGE ? 0 : 1 - distance * 0.35,
                zIndex: count - distance,
              }}
            >
              <Phone
                screen={item.screen}
                alt={item.alt}
                statusBar={item.statusBar}
                sizes="(min-width: 640px) 280px, 58vw"
              />
            </div>
          );
        })}
      </div>

      <div
        className="mt-6 min-h-24 max-w-md px-5 text-center"
        aria-live={isAnnounced ? "polite" : "off"}
        aria-atomic
      >
        <h3 lang={slide.titleLang} className="text-2xl text-white">
          {slide.title}
        </h3>
        <p className="mt-2 text-white/80">{slide.text}</p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <CarouselButton label="Previous screen" onClick={() => go(current - 1)}>
          <ChevronLeft aria-hidden className="size-5" />
        </CarouselButton>
        <CarouselButton
          label={isPaused ? "Play the screens" : "Pause the screens"}
          onClick={() => setIsPaused((paused) => !paused)}
          hidden={prefersReducedMotion}
        >
          {isPaused ? (
            <Play aria-hidden className="size-4" />
          ) : (
            <Pause aria-hidden className="size-4" />
          )}
        </CarouselButton>
        <CarouselButton label="Next screen" onClick={() => go(current + 1)}>
          <ChevronRight aria-hidden className="size-5" />
        </CarouselButton>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-1">
        {slides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Show screen ${index + 1}: ${item.title}`}
            aria-current={index === current ? "true" : undefined}
            onClick={() => go(index)}
            className="group grid size-6 place-items-center rounded-full"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-all duration-300 motion-reduce:transition-none",
                index === current ? "w-6 bg-stop" : "w-2 bg-white/40 group-hover:bg-white/70",
              )}
            />
          </button>
        ))}
      </div>
    </section>
  );
}

function CarouselButton({
  label,
  onClick,
  hidden = false,
  children,
}: {
  label: string;
  onClick: () => void;
  hidden?: boolean;
  children: React.ReactNode;
}) {
  if (hidden) return null;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
    >
      {children}
    </button>
  );
}
