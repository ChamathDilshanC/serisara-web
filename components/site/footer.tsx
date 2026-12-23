/**
 * @file footer.tsx
 * @description The end of every page: legal links and the credits that the data sources
 *   ask for (OpenStreetMap, Geoapify, MET Norway).
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/site
 */
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import NextLink from "next/link";

import { Logo } from "@/components/brand/logo";
import { API_ORIGIN } from "@/lib/site";
import { md } from "@/theme/scheme";

const CREDIT_LINK = { color: "inherit", underline: "always" } as const;

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: `${API_ORIGIN}/account/delete`, label: "Delete your account" },
];

export function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: md("surfaceContainerLow"), mt: 4 }}>
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 3,
          pt: 5,
          pb: 4,
        }}
      >
        <Box sx={{ flex: "1 1 18.75rem" }}>
          <NextLink
            href="/"
            aria-label="Serisara, home"
            style={{ display: "inline-flex", padding: 8, margin: -8, color: md("onSurface") }}
          >
            <Logo label="" style={{ height: 24, width: "auto" }} />
          </NextLink>
          <Typography variant="body2" sx={{ mt: 2, maxWidth: "27.5rem", color: "text.secondary" }}>
            Map data{" "}
            <Link href="https://www.openstreetmap.org/copyright" {...CREDIT_LINK}>
              © OpenStreetMap contributors
            </Link>
            . Places and routes{" "}
            <Link href="https://www.geoapify.com/" {...CREDIT_LINK}>
              Powered by Geoapify
            </Link>
            . Weather from{" "}
            <Link href="https://www.met.no/en" {...CREDIT_LINK}>
              MET Norway
            </Link>
            , under{" "}
            <Link href="https://creativecommons.org/licenses/by/4.0/" {...CREDIT_LINK}>
              CC BY 4.0
            </Link>
            .
          </Typography>
        </Box>

        <nav aria-label="Legal">
          <Box
            component="ul"
            sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, listStyle: "none", m: -1, p: 0 }}
          >
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Button href={link.href} sx={{ color: md("onSurfaceVariant") }}>
                  {link.label}
                </Button>
              </li>
            ))}
          </Box>
        </nav>
      </Container>
      <Box sx={{ borderTop: 1, borderColor: "divider" }}>
        <Container maxWidth="lg" sx={{ py: 3 }}>
          <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8125rem" }}>
            The screens show a test version of the app with sample data.
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", fontSize: "0.8125rem" }}>
            Google Maps and Google Play are trademarks of Google LLC. Waze is a trademark of Waze
            Mobile Ltd. App Store is a service mark of Apple Inc.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
