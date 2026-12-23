/**
 * @file not-found.tsx
 * @description The page for an address that does not exist: a road that ends.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module app
 */
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { Mark } from "@/components/brand/logo";
import { md } from "@/theme/scheme";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Box
      component="main"
      id="main"
      sx={{
        display: "flex",
        minHeight: "80dvh",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: md("surfaceContainerLow"),
        px: 2.5,
        pt: 10,
        textAlign: "center",
      }}
    >
      <Mark label="" style={{ width: 96, height: 96, color: md("onSurface") }} />
      <Typography variant="overline" component="p" sx={{ mt: 4 }}>
        404
      </Typography>
      <Typography variant="h1" sx={{ mt: 1.5, fontSize: "clamp(2.25rem, 5vw, 3rem)" }}>
        This road ends here
      </Typography>
      <Typography sx={{ mt: 2, maxWidth: "28rem", color: "text.secondary" }}>
        The page you are looking for does not exist, or it has moved.
      </Typography>
      <Button href="/" variant="contained" size="large" sx={{ mt: 5 }}>
        Back to the start
      </Button>
    </Box>
  );
}
