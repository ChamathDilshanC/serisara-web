"use client";
/**
 * @file theme.ts
 * @description The MUI theme of the website in the style of Material 3: the colour roles of
 *   scheme.ts, Plus Jakarta Sans for headings and Inter for text, the M3 type scale and
 *   shapes, pill buttons without capitals and flat, tonal surfaces instead of shadows.
 *   A client module, because the links of buttons are Next.js links.
 * @author ChamathDilshanC
 * @created 2026-12-23
 * @lastModified 2026-12-23
 * @module theme
 */
import NextLink from "next/link";
import { createTheme } from "@mui/material/styles";

import { scheme } from "@/theme/scheme";

// next/font sets these variables on <html>. Plus Jakarta Sans and Inter have Latin letters
// only, so Noto draws Sinhala and Tamil.
const SCRIPTS = "var(--font-noto-sinhala), var(--font-noto-tamil), system-ui, sans-serif";
export const FONT_TEXT = `var(--font-inter), ${SCRIPTS}`;
export const FONT_HEADING = `var(--font-jakarta), ${SCRIPTS}`;

/** Corner radii of Material 3, in pixels. */
export const SHAPE = { small: 8, medium: 12, large: 16, extraLarge: 28, full: 999 } as const;

const heading = {
  fontFamily: FONT_HEADING,
  fontWeight: 700,
  textWrap: "balance",
} as const;

/**
 * Blue text. `primary` (#1D6FF4) fills buttons; as text it reaches 4.5:1 only on white, and the
 * bands of the page are tinted. The deep brand blue keeps at least 5.2:1 on every container.
 */
const BLUE_TEXT = scheme.onPrimaryContainer;

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: scheme.primary,
      contrastText: scheme.onPrimary,
      light: scheme.primaryContainer,
      dark: scheme.onPrimaryContainer,
    },
    secondary: { main: scheme.secondary, contrastText: scheme.onSecondary },
    success: { main: scheme.tertiary, contrastText: scheme.onTertiary },
    error: { main: scheme.error, contrastText: scheme.onError },
    background: { default: scheme.surface, paper: scheme.surfaceContainerLowest },
    text: { primary: scheme.onSurface, secondary: scheme.onSurfaceVariant },
    divider: scheme.outlineVariant,
  },
  shape: { borderRadius: SHAPE.medium },
  typography: {
    fontFamily: FONT_TEXT,
    // Display and headline sizes of M3, fluid between phone and desktop.
    h1: {
      ...heading,
      fontSize: "clamp(2.5rem, 6vw, 3.5625rem)",
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
    },
    h2: {
      ...heading,
      fontSize: "clamp(2rem, 4vw, 2.8125rem)",
      lineHeight: 1.15,
      letterSpacing: "-0.02em",
    },
    h3: { ...heading, fontWeight: 600, fontSize: "1.375rem", lineHeight: 1.3 },
    h4: { ...heading, fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.4 },
    subtitle1: { fontSize: "1.125rem", lineHeight: 1.6, color: scheme.onSurfaceVariant },
    body1: { fontSize: "1rem", lineHeight: 1.65 },
    body2: { fontSize: "0.875rem", lineHeight: 1.6 },
    button: { fontWeight: 600, textTransform: "none", letterSpacing: "0.01em" },
    overline: {
      fontWeight: 600,
      fontSize: "0.8125rem",
      letterSpacing: "0.08em",
      lineHeight: 1.5,
      color: BLUE_TEXT,
    },
  },
  components: {
    MuiButtonBase: {
      defaultProps: { LinkComponent: NextLink, disableRipple: false },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: SHAPE.full,
          minHeight: 44,
          paddingInline: 24,
          fontSize: "0.9375rem",
        },
        sizeLarge: { minHeight: 52, paddingInline: 28, fontSize: "1rem" },
        outlined: { borderColor: scheme.outline, color: BLUE_TEXT },
        text: { color: BLUE_TEXT },
      },
    },
    MuiLink: {
      defaultProps: { component: NextLink, underline: "hover" },
      styleOverrides: { root: { textUnderlineOffset: "0.25em", color: BLUE_TEXT } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { borderRadius: SHAPE.large } },
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: SHAPE.small, fontWeight: 500 } },
    },
  },
});
