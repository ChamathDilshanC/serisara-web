/**
 * @file scheme.ts
 * @description The Material 3 colour roles of Serisara, light scheme. The app uses the same
 *   values (src/theme/tokens.js of serisara-mobile); change both together.
 *
 *   Made with Google's material-color-utilities 0.3.0: primary is the brand blue #1E5FBF
 *   itself, with its containers from the same hue; secondary, error and the surfaces come
 *   from the Tonal Spot scheme of that blue; tertiary from the green #146C3B. Contrast on
 *   `surface`: primary 5.8, on-surface-variant 8.9, error 6.2; every on-colour reaches at
 *   least 6.1 on its colour.
 * @author ChamathDilshanC
 * @created 2026-12-23
 * @lastModified 2026-12-23
 * @module theme
 */

export const scheme = {
  primary: "#1E5FBF",
  onPrimary: "#FFFFFF",
  primaryContainer: "#D8E2FF",
  onPrimaryContainer: "#004494",
  secondary: "#575E71",
  onSecondary: "#FFFFFF",
  secondaryContainer: "#DBE2F9",
  onSecondaryContainer: "#3F4759",
  tertiary: "#146C3B",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#A1F5B7",
  onTertiaryContainer: "#005229",
  error: "#BA1A1A",
  onError: "#FFFFFF",
  errorContainer: "#FFDAD6",
  onErrorContainer: "#93000A",
  surface: "#F9F9FF",
  onSurface: "#1A1B20",
  onSurfaceVariant: "#44474F",
  surfaceContainerLowest: "#FFFFFF",
  surfaceContainerLow: "#F3F3FA",
  surfaceContainer: "#EEEDF4",
  surfaceContainerHigh: "#E8E7EF",
  surfaceContainerHighest: "#E2E2E9",
  outline: "#75777F",
  outlineVariant: "#C4C6D0",
  inverseSurface: "#2F3036",
  inverseOnSurface: "#F0F0F7",
  inversePrimary: "#ADC6FF",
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
