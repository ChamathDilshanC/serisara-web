/**
 * @file scheme.ts
 * @description The Material 3 colour roles of Serisara, light scheme. The app uses the same
 *   values (src/theme/tokens.js of serisara-mobile); change both together.
 *
 *   Since 2026-12-23 the brand palette #1B4EF5, #3874FF, #5996FF and #F4CEFF on white,
 *   chosen by the owner: primary #1D6FF4 (white on it 4.53; the #2373F4 asked for gives only
 *   4.35), on-primary-container and secondary the deep blue #1B4EF5, secondary-container the
 *   blossom pink #F4CEFF, surfaces white with cool blue containers; tertiary and error stay.
 *   Contrast on `surface`: primary 4.5, on-surface-variant 8.7, error 6.5; every on-colour
 *   reaches at least 4.5 on its colour.
 * @author ChamathDilshanC
 * @created 2026-12-23
 * @lastModified 2026-12-23
 * @module theme
 */

export const scheme = {
  primary: "#1D6FF4",
  onPrimary: "#FFFFFF",
  primaryContainer: "#DDE7FF",
  onPrimaryContainer: "#1B4EF5",
  secondary: "#1B4EF5",
  onSecondary: "#FFFFFF",
  secondaryContainer: "#F4CEFF",
  onSecondaryContainer: "#4A1460",
  tertiary: "#146C3B",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#A1F5B7",
  onTertiaryContainer: "#005229",
  error: "#BA1A1A",
  onError: "#FFFFFF",
  errorContainer: "#FFDAD6",
  onErrorContainer: "#93000A",
  surface: "#FFFFFF",
  onSurface: "#171B26",
  onSurfaceVariant: "#454B5B",
  surfaceContainerLowest: "#FFFFFF",
  surfaceContainerLow: "#F7F9FF",
  surfaceContainer: "#F0F4FF",
  surfaceContainerHigh: "#E9EEFC",
  surfaceContainerHighest: "#E2E8F8",
  outline: "#737A8C",
  outlineVariant: "#C9D0E0",
  inverseSurface: "#2C3040",
  inverseOnSurface: "#EFF2FB",
  inversePrimary: "#A9C4FF",
} as const;

export type SchemeRole = keyof typeof scheme;

/** The red stop of the logo: for dots and accents only, never for text (4.2 on white). */
export const STOP_RED = "#E5383B";

/** `onPrimaryContainer` → `--md-on-primary-container`. */
export function roleVariable(role: SchemeRole): string {
  return `--md-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
}

/** A colour role as a CSS value, for `sx` props of server components. */
export function md(role: SchemeRole): string {
  return `var(${roleVariable(role)})`;
}

/** Every role as a CSS custom property of `:root`. */
export const SCHEME_VARIABLES: Record<string, string> = Object.fromEntries(
  Object.entries(scheme).map(([role, value]) => [roleVariable(role as SchemeRole), value]),
);
