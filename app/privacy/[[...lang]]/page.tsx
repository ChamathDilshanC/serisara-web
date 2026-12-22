/**
 * @file page.tsx
 * @description The privacy policy in English, Sinhala or Tamil, from the backend's texts.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module app/privacy
 */
import {
  LegalPage,
  type LegalParams,
  legalMetadata,
  legalParams,
} from "@/components/legal/legal-page";

export const generateStaticParams = legalParams;

export function generateMetadata(props: LegalParams) {
  return legalMetadata("privacy", props);
}

export default function Page({ params }: LegalParams) {
  return <LegalPage document="privacy" params={params} />;
}
