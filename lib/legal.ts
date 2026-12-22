/**
 * @file legal.ts
 * @description Turns the terms of use and the privacy policy from content/legal.json into
 *   HTML at build time. It works like the backend's own pages: placeholders without a
 *   value stay visible, and a language counts as a draft until the owner marks it as
 *   reviewed.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module lib
 */
import MarkdownIt from "markdown-it";

import legal from "@/content/legal.json";
import { API_ORIGIN } from "@/lib/site";

export type LegalDocument = "terms" | "privacy";
export type Language = "en" | "si" | "ta";

export const LANGUAGES: readonly Language[] = ["en", "si", "ta"];

export const LANGUAGE_NAMES: Record<Language, string> = {
  en: "English",
  si: "සිංහල",
  ta: "தமிழ்",
};

const PLACEHOLDER = /<([A-Z_]+)>/g;

// Raw HTML in the texts is shown as text, as on the backend's pages.
const markdown = new MarkdownIt("commonmark", { html: false }).enable("table");

export interface RenderedLegal {
  title: string;
  html: string;
  isDraft: boolean;
  draftNote: string;
}

/**
 * Returns the language for the optional last part of a legal page's address.
 *
 * @param segments - The `[[...lang]]` parameter: missing for English, or one code.
 * @returns The language, or `null` when the address names none of the three.
 */
export function languageFromSegments(segments: string[] | undefined): Language | null {
  if (!segments || segments.length === 0) return "en";
  if (segments.length > 1) return null;
  const [code] = segments;
  return code === "si" || code === "ta" ? code : null;
}

/**
 * Renders one legal text.
 *
 * The link to delete an account points at the API, which serves that page, and keeps the
 * language.
 */
export function renderLegal(document: LegalDocument, language: Language): RenderedLegal {
  const values: Record<string, string | null> = legal.details.values;
  const source = legal.documents[document][language]
    .replace(PLACEHOLDER, (found, name: string) => values[name] ?? found)
    .replaceAll("](/account/delete)", `](${API_ORIGIN}/account/delete?lang=${language})`);
  const [firstLine, ...rest] = source.split("\n");
  const html = markdown
    .render(rest.join("\n"))
    // A wide table scrolls sideways on a phone, so it must be reachable with the keyboard.
    .replaceAll("<table>", '<div class="table-scroll" tabindex="0"><table>')
    .replaceAll("</table>", "</table></div>");
  return {
    title: firstLine.replace(/^# /, ""),
    html,
    isDraft: !legal.details.is_reviewed[language],
    draftNote: legal.draftNotes[language],
  };
}
