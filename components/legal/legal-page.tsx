/**
 * @file legal-page.tsx
 * @description The page of a legal text in one language, with links to the other two
 *   languages and a visible note while the text is a draft.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/legal
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  LANGUAGE_NAMES,
  LANGUAGES,
  type Language,
  type LegalDocument,
  languageFromSegments,
  renderLegal,
} from "@/lib/legal";
import { cn } from "@/lib/utils";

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
    <main id="main" className="mx-auto w-full max-w-3xl px-5 pt-28 pb-24 sm:px-8">
      <nav aria-label="Language" className="mb-10 flex flex-wrap gap-2">
        {LANGUAGES.map((code) => (
          <Link
            key={code}
            href={pathOf(document, code)}
            lang={code}
            aria-current={code === language ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors",
              code === language
                ? "border-ink bg-ink text-white"
                : "border-border hover:border-ink hover:bg-soft",
            )}
          >
            {LANGUAGE_NAMES[code]}
          </Link>
        ))}
      </nav>
      <article lang={language} className="legal">
        {isDraft && (
          <p role="note" className="legal-draft">
            {draftNote}
          </p>
        )}
        <h1>{title}</h1>
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </main>
  );
}
