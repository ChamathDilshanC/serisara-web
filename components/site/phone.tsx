/**
 * @file phone.tsx
 * @description A phone drawn in CSS around a screenshot of the app, with a status bar and
 *   the camera cut-out. The screenshots were taken at 393 by 852 points, without a status
 *   bar, so the frame adds one above them.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/site
 */
import Box from "@mui/material/Box";
import Image, { type StaticImageData } from "next/image";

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
}

/** A phone with a screenshot. It fills the width of its parent; the height follows. */
export function Phone({
  screen,
  alt,
  statusBar,
  isStatusBarLight = false,
  sizes,
  preload = false,
}: PhoneProps) {
  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "13.5% / 6.2%",
        bgcolor: "#1A1B20",
        p: "3.2%",
        boxShadow: "0 24px 48px rgb(26 27 32 / 0.22)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "10.5% / 4.9%",
          bgcolor: statusBar,
        }}
      >
        {/* 47 of the 899 points of the screen are the status bar. */}
        <Box
          aria-hidden
          sx={{
            position: "relative",
            height: 0,
            pb: "12%",
            color: isStatusBarLight ? "#FFFFFF" : "#000000",
          }}
        >
          <Box
            component="span"
            sx={{
              position: "absolute",
              top: "38%",
              left: "9%",
              fontSize: "clamp(6px, 3.4cqw, 13px)",
              fontWeight: 600,
              letterSpacing: "-0.01em",
            }}
          >
            08:30
          </Box>
          <Box
            component="span"
            sx={{
              position: "absolute",
              top: "30%",
              left: "50%",
              height: "42%",
              width: "31%",
              translate: "-50% 0",
              borderRadius: 999,
              bgcolor: "#000000",
            }}
          />
          <Box
            component="span"
            sx={{
              position: "absolute",
              top: "42%",
              right: "9%",
              height: "22%",
              width: "7%",
              border: "1px solid currentColor",
              borderRadius: "3px",
              p: "1px",
              opacity: 0.8,
            }}
          >
            <Box
              component="span"
              sx={{
                display: "block",
                height: "100%",
                width: "78%",
                borderRadius: "1.5px",
                bgcolor: "currentColor",
              }}
            />
          </Box>
        </Box>
        <Image
          src={screen}
          alt={alt}
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : "lazy"}
          style={{ display: "block", width: "100%", height: "auto" }}
          draggable={false}
        />
      </Box>
    </Box>
  );
}
