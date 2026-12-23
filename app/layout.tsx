/**
 * @file layout.tsx
 * @description The frame of every page: fonts, the MUI theme, metadata for search engines
 *   and social networks, the header and the footer.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module app
 */
import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Sinhala, Noto_Sans_Tamil, Plus_Jakarta_Sans } from "next/font/google";

import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { SITE_DESCRIPTION, SITE_NAME, siteUrl } from "@/lib/site";
import { Providers } from "@/theme/providers";
import "./globals.css";

// Only the weights the pages use. All four fonts are under the SIL Open Font License and
// are served from this site: next/font downloads them at build time.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
});

// Sinhala and Tamil appear on the legal pages and in a few words of the home page, so they
// load only where such text is drawn instead of being preloaded on every page.
const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-sinhala",
  preload: false,
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-tamil",
  preload: false,
});

const FONT_VARIABLES = [inter, jakarta, notoSinhala, notoTamil]
  .map((font) => font.variable)
  .join(" ");

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: `${SITE_NAME}: plan your trip around Sri Lanka`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME}: plan your trip around Sri Lanka`,
    description: SITE_DESCRIPTION,
    locale: "en",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#F9F9FF",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={FONT_VARIABLES}>
      <body>
        <Providers>
          <Header />
          <div className="page">{children}</div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
