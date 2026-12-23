/**
 * @file features.tsx
 * @description What the app does, as four Material cards that come in one after another,
 *   and a band that shows the three languages. Every claim matches what the app does today;
 *   see the status table of the app's README.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/sections
 */
import type { CSSProperties, ReactNode } from "react";
import ExploreOutlined from "@mui/icons-material/ExploreOutlined";
import NavigationOutlined from "@mui/icons-material/NavigationOutlined";
import WbSunnyOutlined from "@mui/icons-material/WbSunnyOutlined";
import WifiOffOutlined from "@mui/icons-material/WifiOffOutlined";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { SectionHeading } from "@/components/sections/section-heading";
import { md } from "@/theme/scheme";

interface Feature {
  icon: ReactNode;
  title: string;
  text: string;
  /** Draw the card in the primary colour, to lead the eye to it. */
  isHighlighted?: boolean;
}

const FEATURES: Feature[] = [
  {
    icon: <ExploreOutlined />,
    title: "Explore nearby",
    text: "See what is around you or around any town, within 5 to 50 km: attractions, parks and nature, museums and heritage.",
  },
  {
    icon: <WbSunnyOutlined />,
    title: "Weather at every stop",
    text: "The forecast for the hour you arrive, not just for today.",
    isHighlighted: true,
  },
  {
    icon: <NavigationOutlined />,
    title: "Go with Google Maps or Waze",
    text: "When it is time to leave, open the route in the app you already navigate with.",
  },
  {
    icon: <WifiOffOutlined />,
    title: "Works without a signal",
    text: "Saved trips, saved places and offline guides open in the hills too. Only a new route needs a connection.",
  },
];

/** "Explore Sri Lanka" as the home screen of the app says it in each language. */
const LANGUAGES = [
  { lang: "en", text: "Explore Sri Lanka" },
  { lang: "si", text: "ශ්‍රී ලංකාව ගවේෂණය කරන්න" },
  { lang: "ta", text: "இலங்கையை ஆராயுங்கள்" },
];

export function Features() {
  return (
    <Container
      component="section"
      id="features"
      aria-labelledby="features-title"
      maxWidth="lg"
      sx={{ pt: 12, pb: 5 }}
    >
      <SectionHeading
        overline="What it does"
        title="Everything for the road, and calm to look at."
        id="features-title"
        maxWidth="45rem"
      />

      <Box
        component="ul"
        sx={{
          mt: 5,
          mb: 0,
          p: 0,
          listStyle: "none",
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
        }}
      >
        {FEATURES.map((feature, index) => (
          <Card
            key={feature.title}
            component="li"
            data-reveal
            style={{ "--reveal-delay": `${index * 90}ms` } as CSSProperties}
            sx={{
              p: 3.5,
              bgcolor: feature.isHighlighted ? md("primary") : md("surfaceContainer"),
              color: feature.isHighlighted ? md("onPrimary") : md("onSurface"),
            }}
          >
            <Box
              aria-hidden
              sx={{
                display: "grid",
                placeItems: "center",
                width: 48,
                height: 48,
                borderRadius: 3,
                bgcolor: feature.isHighlighted ? "rgb(255 255 255 / 0.18)" : md("primaryContainer"),
                color: feature.isHighlighted ? md("onPrimary") : md("onPrimaryContainer"),
              }}
            >
              {feature.icon}
            </Box>
            <Typography variant="h3" sx={{ mt: 2.5 }}>
              {feature.title}
            </Typography>
            <Typography
              sx={{
                mt: 1.25,
                color: feature.isHighlighted ? md("onPrimary") : md("onSurfaceVariant"),
              }}
            >
              {feature.text}
            </Typography>
          </Card>
        ))}
      </Box>

      <Card
        data-reveal
        sx={{
          mt: 2,
          p: 3.5,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 3,
          bgcolor: md("secondaryContainer"),
          color: md("onSecondaryContainer"),
        }}
      >
        <Typography variant="h3" component="p" sx={{ flex: "1 1 16rem" }}>
          Every screen in English, Sinhala and Tamil.
        </Typography>
        <Box
          component="ul"
          sx={{ display: "flex", flexWrap: "wrap", gap: 1.25, listStyle: "none", m: 0, p: 0 }}
        >
          {LANGUAGES.map(({ lang, text }) => (
            <Box
              component="li"
              key={lang}
              lang={lang}
              sx={{
                borderRadius: 2,
                bgcolor: md("surfaceContainerLowest"),
                color: md("onSurface"),
                px: 2,
                py: 1.25,
                fontSize: "1.0625rem",
              }}
            >
              {text}
            </Box>
          ))}
        </Box>
      </Card>
    </Container>
  );
}
