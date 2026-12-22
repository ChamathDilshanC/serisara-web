/**
 * @file phone.tsx
 * @description A phone drawn in CSS around a screenshot of the app, with a status bar and
 *   the camera cut-out. The screenshots were taken at 393 by 852 points, without a status
 *   bar, so the frame adds one above them.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/site
 */
import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/utils";

export interface PhoneProps {
  screen: StaticImageData;
  /** Describes what the screen shows. */
  alt: string;
  /** Colour behind the status bar; matches the top of the screenshot. */
  statusBar: string;
  /** Draw the clock and the battery in white, for a dark top of the screen. */
  isStatusBarLight?: boolean;
  /** How wide the phone is drawn, for the `sizes` of the picture. */
  sizes: string;
  /** Load the picture at once, for the first screen of the page. */
  preload?: boolean;
  className?: string;
}

/** A phone with a screenshot. Its width comes from `className`; the height follows. */
export function Phone({
  screen,
  alt,
  statusBar,
  isStatusBarLight = false,
  sizes,
  preload = false,
  className,
}: PhoneProps) {
  const icons = isStatusBarLight ? "text-white" : "text-black";
  return (
    <div
      className={cn(
        "relative rounded-[13.5%/6.2%] bg-ink p-[3.2%] shadow-[0_30px_60px_rgb(28_58_92/0.28)]",
        className,
      )}
    >
      <div
        className="relative overflow-hidden rounded-[10.5%/4.9%]"
        style={{ backgroundColor: statusBar }}
      >
        {/* 47 of the 899 points of the screen are the status bar. */}
        <div aria-hidden className={cn("relative h-0 pb-[12%]", icons)}>
          <span className="absolute top-[38%] left-[9%] text-[clamp(6px,3.4cqw,13px)] font-semibold tracking-tight">
            08:30
          </span>
          <span className="absolute top-[30%] left-1/2 h-[42%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
          <span className="absolute top-[42%] right-[9%] h-[22%] w-[7%] rounded-[3px] border border-current/70 p-px">
            <span className="block h-full w-[78%] rounded-[1.5px] bg-current" />
          </span>
        </div>
        <Image
          src={screen}
          alt={alt}
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          className="block h-auto w-full"
          draggable={false}
        />
      </div>
    </div>
  );
}
