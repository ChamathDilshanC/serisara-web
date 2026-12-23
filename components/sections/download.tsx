/**
 * @file download.tsx
 * @description Where the app will be, on the inverse surface of Material 3. There is no
 *   store listing yet, so this says so instead of linking to one; it collects no addresses.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/sections
 */
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { ROAD_PATH } from "@/components/brand/logo";
import { md } from "@/theme/scheme";

const STORES = ["App Store", "Google Play"];

export function Download() {
  return (
    <Container
      component="section"
      id="download"
      aria-labelledby="download-title"
      maxWidth="lg"
      sx={{ pt: 8, pb: 10 }}
    >
      <Box
        data-reveal
        sx={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          borderRadius: 7,
          bgcolor: md("inverseSurface"),
          color: md("inverseOnSurface"),
          p: "clamp(2rem, 6vw, 4rem)",
        }}
      >
        <Box
          component="svg"
          aria-hidden
          viewBox="0 0 100 100"
          sx={{
            position: "absolute",
            right: "-4rem",
            bottom: "-6rem",
            zIndex: -1,
            width: "24rem",
            height: "24rem",
            color: md("inversePrimary"),
            opacity: 0.16,
            display: { xs: "none", sm: "block" },
          }}
        >
          <path d={ROAD_PATH} fill="currentColor" />
        </Box>
        <Box sx={{ maxWidth: "38.75rem" }}>
          <Typography
            variant="h2"
            id="download-title"
            sx={{ fontSize: "clamp(1.875rem, 4vw, 2.75rem)" }}
          >
            Coming to the App Store and Google Play.
          </Typography>
          <Typography sx={{ mt: 2, fontSize: "1.125rem", textWrap: "pretty", opacity: 0.9 }}>
            Serisara is being tested now. This page will say when you can download it.
          </Typography>
          <Box
            component="ul"
            sx={{
              mt: 3.5,
              mb: 0,
              p: 0,
              listStyle: "none",
              display: "flex",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            {STORES.map((store) => (
              <Box
                component="li"
                key={store}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 52,
                  px: 3,
                  borderRadius: 999,
                  border: 1,
                  borderColor: "rgb(255 255 255 / 0.28)",
                  fontWeight: 600,
                }}
              >
                {store} · soon
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Container>
  );
}
