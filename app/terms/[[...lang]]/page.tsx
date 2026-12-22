/**
 * @file page.tsx
 * @description The terms of use in English, Sinhala or Tamil, from the backend's texts.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app/terms
 */
import {
  LegalPage,
  type LegalParams,
  legalMetadata,
  legalParams,
} from "@/components/legal/legal-page";

export const generateStaticParams = legalParams;

export function generateMetadata(props: LegalParams) {
  return legalMetadata("terms", props);
}

export default function Page({ params }: LegalParams) {
  return <LegalPage document="terms" params={params} />;
}
