/**
 * @file faq.tsx
 * @description Questions people ask before they install the app. They stay native
 *   disclosures instead of MUI accordions, because those need JavaScript to open and every
 *   page must work without it; the browser's find bar opens them too. The answers follow
 *   the privacy policy and the terms of use; change them together.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/sections
 */
import type { ReactNode } from "react";
import Add from "@mui/icons-material/Add";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";

import { SectionHeading } from "@/components/sections/section-heading";

const QUESTIONS: { question: string; answer: ReactNode }[] = [
  {
    question: "When can I download Serisara?",
    answer:
      "Serisara is being tested now. It will come to the App Store and Google Play; this page will say when.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. You can look around, explore and plan without one. Sign in with a code sent to your email, or with Google, to keep your trips and saved places on all your devices.",
  },
  {
    question: "How exact are the arrival times?",
    answer:
      "They are estimates without live traffic, based on the roads and how you travel. Google Maps or Waze take over with live traffic once you are on your way.",
  },
  {
    question: "What happens with my location?",
    answer: (
      <>
        Serisara asks for it only after you tap “Use my location”, and rounds it on your phone to
        about 100 metres before it is used. You can always pick a town instead. The{" "}
        <Link href="/privacy" underline="always">
          privacy policy
        </Link>{" "}
        has the details.
      </>
    ),
  },
  {
    question: "Does it work without a connection?",
    answer:
      "Saved trips, saved places and offline guides open without one, which helps in the hills. Searching and a new route need a connection.",
  },
  {
    question: "Where do the places and the weather come from?",
    answer:
      "Places we picked and described ourselves come first. More places and the routes come from Geoapify, built on OpenStreetMap. The forecasts come from MET Norway, the weather service of Norway.",
  },
  {
    question: "How do I delete my account?",
    answer:
      "In the app, open Profile, then Settings, then Delete account. It is deleted at once, with your trips and saved places.",
  },
];

export function Faq() {
  return (
    <Container
      component="section"
      id="faq"
      aria-labelledby="faq-title"
      maxWidth="lg"
      sx={{ display: "flex", flexWrap: "wrap", gap: 5, pt: 10, pb: 5 }}
    >
      <Box sx={{ flex: "1 1 17.5rem" }}>
        <SectionHeading overline="Questions" title="Good to know" id="faq-title" />
      </Box>
      <Box data-reveal sx={{ minWidth: 0, flex: "999 1 35rem" }}>
        {QUESTIONS.map((item, index) => (
          <details key={item.question} open={index === 0} className="faq-item">
            <summary>
              {item.question}
              <Add aria-hidden className="faq-icon" />
            </summary>
            <Typography sx={{ mb: 2.5, color: "text.secondary" }}>{item.answer}</Typography>
          </details>
        ))}
      </Box>
    </Container>
  );
}
