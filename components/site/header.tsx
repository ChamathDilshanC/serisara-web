/**
 * @file header.tsx
 * @description The top app bar of every page: the logo, links to the sections of the home
 *   page, the main action and a skip link for keyboard users. It lies over the top of the
 *   page, so the tonal surface of the hero runs behind it.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/site
 */
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import NextLink from "next/link";

import { Logo } from "@/components/brand/logo";
import { md } from "@/theme/scheme";

const SECTIONS = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#faq", label: "Questions" },
];

export function Header() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Box component="header" sx={{ position: "absolute", insetInline: 0, top: 0, zIndex: 1100 }}>
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            height: 80,
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <NextLink
            href="/"
            aria-label="Serisara, home"
            style={{ display: "inline-flex", padding: 8, margin: -8, color: md("onSurface") }}
          >
            <Logo label="" style={{ height: 28, width: "auto" }} />
          </NextLink>
          <Box component="nav" aria-label="Main" sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component="ul"
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 0.5,
                listStyle: "none",
                m: 0,
                mr: 1.5,
                p: 0,
              }}
            >
              {SECTIONS.map((section) => (
                <li key={section.href}>
                  <Button href={section.href} sx={{ color: md("onSurfaceVariant"), px: 2 }}>
                    {section.label}
                  </Button>
                </li>
              ))}
            </Box>
            <Button href="/#download" variant="contained">
              Get the app
            </Button>
          </Box>
        </Container>
      </Box>
    </>
  );
}
