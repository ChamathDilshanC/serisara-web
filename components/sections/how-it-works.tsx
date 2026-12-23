/**
 * @file how-it-works.tsx
 * @description Four steps from an idea to the road. The last one carries the red of the
 *   stop in the logo.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/sections
 */
import type { CSSProperties } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { SectionHeading } from "@/components/sections/section-heading";
import { md, STOP_RED } from "@/theme/scheme";

const STEPS = [
  {
    title: "Find places",
    text: "Search by name, or explore what is around you or a town you will pass.",
  },
  {
    title: "Add your stops",
    text: "Add places as stops, put them in order and say how long you stay.",
  },
  {
    title: "See your day",
    text: "Pick when you leave. See when you reach each stop and the weather then.",
  },
  {
    title: "Drive",
    text: "Open the route in Google Maps or Waze, and enjoy the drive.",
  },
];

export function HowItWorks() {
  return (
    <Container
      component="section"
      id="how-it-works"
      aria-labelledby="how-title"
      maxWidth="lg"
      sx={{ pt: 10, pb: 5 }}
    >
      <SectionHeading
        overline="How it works"
        title="Four steps to a good day out."
        id="how-title"
      />

      <Box
        component="ol"
        sx={{
          mt: 5.5,
          mb: 0,
          p: 0,
          listStyle: "none",
          display: "grid",
          gap: 3.5,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
        }}
      >
        {STEPS.map((step, index) => {
          const isLast = index === STEPS.length - 1;
          return (
            <Box
              component="li"
              key={step.title}
              data-reveal
              style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
              sx={{ minWidth: 0 }}
            >
              {/*
                Bold at 19 px is large text for WCAG, which needs 3:1. White on the stop red
                is 4.2:1, so the last number keeps enough contrast too.
              */}
              <Box
                aria-hidden
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  fontSize: "1.1875rem",
                  fontWeight: 700,
                  bgcolor: isLast ? STOP_RED : md("primaryContainer"),
                  color: isLast ? "#FFFFFF" : md("onPrimaryContainer"),
                }}
              >
                {index + 1}
              </Box>
              <Typography variant="h4" component="h3" sx={{ mt: 2.25 }}>
                <span className="visually-hidden">Step {index + 1}: </span>
                {step.title}
              </Typography>
              <Typography sx={{ mt: 1, color: "text.secondary" }}>{step.text}</Typography>
            </Box>
          );
        })}
      </Box>
    </Container>
  );
}
