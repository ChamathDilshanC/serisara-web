"use client";
/**
 * @file providers.tsx
 * @description Puts the MUI theme around every page. The Emotion cache collects the styles
 *   of a page while it is prerendered, so the HTML arrives styled and stays complete
 *   without JavaScript. The colour roles become CSS variables of :root, for sx values of
 *   server components.
 * @author ChamathDilshanC
 * @created 2026-12-23
 * @lastModified 2026-12-23
 * @module theme
 */
import type { ReactNode } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import CssBaseline from "@mui/material/CssBaseline";
import GlobalStyles from "@mui/material/GlobalStyles";
import { ThemeProvider } from "@mui/material/styles";

import { SCHEME_VARIABLES } from "@/theme/scheme";
import { theme } from "@/theme/theme";

export function Providers({ children }: { children: ReactNode }) {
  return (
    // The layer lets globals.css, which is outside any layer, win over MUI's own styles.
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles styles={{ ":root": SCHEME_VARIABLES }} />
        {children}
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
