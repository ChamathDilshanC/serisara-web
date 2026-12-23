/**
 * @file legal-page.tsx
 * @description The page of a legal text in one language, with links to the other two
 *   languages and a visible note while the text is a draft.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-23
 * @module components/legal
 */
import type { Metadata } from "next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { notFound } from "next/navigation";

import {
  LANGUAGE_NAMES,
  LANGUAGES,
  type Language,
  type LegalDocument,
  languageFromSegments,
  renderLegal,
} from "@/lib/legal";

/** Parameters of `app/<document>/[[...lang]]`. */
export interface LegalParams {
  params: Promise<{ lang?: string[] }>;
}

function pathOf(document: LegalDocument, language: Language): string {
  return language === "en" ? `/${document}` : `/${document}/${language}`;
}

/** Every language of a document, for `generateStaticParams`. */
export function legalParams(): { lang: string[] }[] {
  return LANGUAGES.map((language) => ({ lang: language === "en" ? [] : [language] }));
}

/**
 * Builds the metadata of a legal page. A draft is kept out of search engines, because
 * nobody should find a text that is not valid yet.
 */
export async function legalMetadata(
  document: LegalDocument,
  { params }: LegalParams,
): Promise<Metadata> {
  const language = languageFromSegments((await params).lang);
  if (!language) return {};
  const { title, isDraft } = renderLegal(document, language);
  return {
    title,
    alternates: {
      canonical: pathOf(document, language),
      languages: Object.fromEntries(LANGUAGES.map((code) => [code, pathOf(document, code)])),
    },
    robots: isDraft ? { index: false, follow: true } : undefined,
  };
}

/** Renders a legal text; an unknown language is a 404. */
export async function LegalPage({ document, params }: LegalParams & { document: LegalDocument }) {
  const language = languageFromSegments((await params).lang);
  if (!language) notFound();
  const { title, html, isDraft, draftNote } = renderLegal(document, language);

  return (
    <Box
      component="main"
      id="main"
      sx={{ mx: "auto", width: "100%", maxWidth: "48rem", px: { xs: 2.5, sm: 4 }, pt: 14, pb: 12 }}
    >
      <Box
        component="nav"
        aria-label="Language"
        sx={{ mb: 5, display: "flex", flexWrap: "wrap", gap: 1 }}
      >
        {LANGUAGES.map((code) => {
          const isCurrent = code === language;
          return (
            <Button
              key={code}
              href={pathOf(document, code)}
              lang={code}
              aria-current={isCurrent ? "page" : undefined}
              variant={isCurrent ? "contained" : "outlined"}
            >
              {LANGUAGE_NAMES[code]}
            </Button>
          );
        })}
      </Box>
      <article lang={language} className="legal">
        {isDraft && (
          <p role="note" className="legal-draft">
            {draftNote}
          </p>
        )}
        <h1>{title}</h1>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </Box>
  );
}
