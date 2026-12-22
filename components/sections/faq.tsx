/**
 * @file faq.tsx
 * @description Questions people ask before they install the app. The answers follow the
 *   privacy policy and the terms of use; change them together.
 * @author ChamathDilshanC
 * @created 2026-12-22
 * @lastModified 2026-12-22
 * @module components/sections
 */
import Link from "next/link";
import type { ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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
        <Link href="/privacy" className="underline underline-offset-4">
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
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <div data-reveal>
          <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            FAQ
          </p>
          <h2 id="faq-title" className="mt-3 text-4xl tracking-tight sm:text-5xl">
            Good to know
          </h2>
        </div>
        <div data-reveal>
          <Accordion className="border-t border-border">
            {QUESTIONS.map((item) => (
              <AccordionItem key={item.question} className="border-b border-border">
                <AccordionTrigger className="py-5 font-sans text-base font-medium hover:no-underline sm:text-lg">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
