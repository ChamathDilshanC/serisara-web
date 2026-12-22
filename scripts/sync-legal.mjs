#!/usr/bin/env node
/**
 * @file sync-legal.mjs
 * @description Copies the terms of use and the privacy policy from the backend into
 *   content/legal.json, which the pages /terms and /privacy are built from. The backend
 *   stays the only place where the texts are edited.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module scripts
 *
 * Usage:
 *   node scripts/sync-legal.mjs [backend-folder]          write content/legal.json
 *   node scripts/sync-legal.mjs --check [backend-folder]  exit 1 if it is out of date
 *
 * The backend folder defaults to ../backend, where the main repository checks it out.
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DOCUMENTS = ["terms", "privacy"];
const LANGUAGES = ["en", "si", "ta"];
const TARGET = fileURLToPath(new URL("../content/legal.json", import.meta.url));

const args = process.argv.slice(2);
const isCheck = args.includes("--check");
const backend = path.resolve(args.find((arg) => arg !== "--check") ?? "../backend");

async function readText(...parts) {
  return readFile(path.join(backend, ...parts), "utf8");
}

async function build() {
  const details = JSON.parse(await readText("legal", "details.json"));
  const pageTexts = JSON.parse(await readText("app", "api", "pages", "legal.json"));
  const documents = {};
  for (const document of DOCUMENTS) {
    documents[document] = {};
    for (const language of LANGUAGES) {
      const suffix = language === "en" ? "" : `.${language}`;
      documents[document][language] = await readText("legal", `${document}${suffix}.md`);
    }
  }
  const draftNotes = Object.fromEntries(
    LANGUAGES.map((language) => [language, pageTexts[language].draft]),
  );
  return `${JSON.stringify({ details, draftNotes, documents }, null, 2)}\n`;
}

const fresh = await build();
if (!isCheck) {
  await writeFile(TARGET, fresh);
  console.log(`Wrote ${path.relative(process.cwd(), TARGET)} from ${backend}`);
} else {
  const current = await readFile(TARGET, "utf8").catch(() => "");
  if (current !== fresh) {
    console.error("content/legal.json differs from the backend. Run: npm run legal:sync");
    process.exit(1);
  }
  console.log("content/legal.json matches the backend.");
}
