/**
 * @file faq.tsx
 * @description Questions people ask before they install the app, as native disclosures that
 *   open without JavaScript and with the browser's search. The answers follow the privacy
 *   policy and the terms of use; change them together.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { Plus } from "lucide-react";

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
        <Link
          href="/privacy"
          className="text-action underline decoration-action/40 underline-offset-4 hover:decoration-action"
        >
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
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto flex max-w-[75rem] flex-wrap gap-10 px-[clamp(1.25rem,5vw,3rem)] pt-20 pb-10"
    >
      <div data-reveal className="flex-[1_1_17.5rem]">
        <p className="eyebrow">Questions</p>
        <h2 id="faq-title" className="section-title">
          Good to know
        </h2>
      </div>
      <div data-reveal className="min-w-0 flex-[999_1_35rem]">
        {QUESTIONS.map((item, index) => (
          <details key={item.question} open={index === 0} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus
                aria-hidden
                className="size-5.5 shrink-0 transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="mb-5 leading-relaxed text-body">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
