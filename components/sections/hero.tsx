/**
 * @file hero.tsx
 * @description The first screen of the home page on a tonal surface: what Serisara is, two
 *   actions and three phones with the home screen, the weather and a route.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/sections
 */
import type { CSSProperties } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { ROAD_PATH } from "@/components/brand/logo";
import { SCREENS } from "@/components/sections/screens";
import { Phone } from "@/components/site/phone";
import { md, STOP_RED } from "@/theme/scheme";

const PHONE_SIZES = "(min-width: 1024px) 230px, 41vw";

export function Hero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        isolation: "isolate",
        overflow: "hidden",
        bgcolor: md("surfaceContainerLow"),
        borderBottomLeftRadius: { xs: 28, md: 48 },
        borderBottomRightRadius: { xs: 28, md: 48 },
        pt: 10,
      }}
    >
      <Box
        component="svg"
        aria-hidden
        viewBox="0 0 100 100"
        sx={{
          position: "absolute",
          top: "-10rem",
          right: "-14rem",
          zIndex: -1,
          width: "47.5rem",
          height: "47.5rem",
          color: md("primaryContainer"),
          opacity: 0.7,
        }}
      >
        <path d={ROAD_PATH} fill="currentColor" />
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 5,
          pt: "clamp(1.5rem, 6vw, 4.5rem)",
          pb: 12,
        }}
      >
        <Box className="rise" sx={{ minWidth: 0, flex: "1 1 27.5rem" }}>
          <Chip
            icon={
              <Box
                component="span"
                aria-hidden
                sx={{ width: 8, height: 8, borderRadius: 999, bgcolor: STOP_RED }}
              />
            }
            label="Travel guide and trip planner for Sri Lanka"
            sx={{
              height: 36,
              bgcolor: md("surfaceContainerLowest"),
              border: 1,
              borderColor: "divider",
              color: md("onSurface"),
              "& .MuiChip-icon": { ml: 1.5, mr: -0.5 },
            }}
          />
          <Typography variant="h1" sx={{ mt: 3 }}>
            Plan your trip around Sri Lanka, stop by stop.
          </Typography>
          <Typography
            sx={{
              mt: 3,
              maxWidth: "32.5rem",
              fontSize: "clamp(1.0625rem, 1.6vw, 1.25rem)",
              lineHeight: 1.6,
              color: "text.secondary",
            }}
          >
            Find places nearby, see when you arrive at each stop and what the weather will be, then
            go there with Google Maps or Waze.
          </Typography>
          <Box sx={{ mt: 4, display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            <Button href="#download" variant="contained" size="large">
              Coming to iPhone and Android
            </Button>
            <Button href="#how-it-works" variant="outlined" size="large">
              See how it works
            </Button>
          </Box>
          <Typography sx={{ mt: 3.5, fontSize: "0.9375rem", color: "text.secondary" }}>
            English · <span lang="si">සිංහල</span> · <span lang="ta">தமிழ்</span>
          </Typography>
        </Box>

        <Box
          className="rise"
          style={{ "--rise-delay": "120ms" } as CSSProperties}
          sx={{
            position: "relative",
            mx: "auto",
            aspectRatio: "56 / 60",
            width: "100%",
            maxWidth: "35rem",
            minWidth: 0,
            flex: "1 1 28.75rem",
          }}
        >
          <Box sx={{ position: "absolute", top: "11.5%", left: 0, width: "41%", rotate: "-6deg" }}>
            <Phone {...SCREENS.home} sizes={PHONE_SIZES} />
          </Box>
          <Box sx={{ position: "absolute", top: "11.5%", right: 0, width: "41%", rotate: "6deg" }}>
            <Phone {...SCREENS.route} sizes={PHONE_SIZES} />
          </Box>
          <Box sx={{ position: "absolute", top: 0, left: "29.5%", zIndex: 1, width: "41%" }}>
            <Phone {...SCREENS.weather} sizes={PHONE_SIZES} preload />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
