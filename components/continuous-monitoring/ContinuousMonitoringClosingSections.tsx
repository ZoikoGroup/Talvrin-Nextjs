"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

type OutcomeKey =
  | "No change needed"
  | "Update the wording"
  | "Wait for more evidence"
  | "Ask a new question";

const OUTCOMES: Record<
  OutcomeKey,
  {
    beforeQuote: string;
    beforeNote: string;
    afterLabel: string;
    afterQuote: string;
    afterNote: string;
  }
> = {
  "No change needed": {
    beforeQuote: "“Rents rose 3.8% in the year to May.”",
    beforeNote: "Kept as it was, with its date.",
    afterLabel: "After your review",
    afterQuote: "“Rents rose 3.8% in the year to May.”",
    afterNote:
      "The baseline wording stands. A note records that version 2 was checked.",
  },
  "Update the wording": {
    beforeQuote: "“Rents rose 3.8% in the year to May.”",
    beforeNote: "Kept as it was, with its date.",
    afterLabel: "After your review",
    afterQuote: "“Rents rose 3.8% in the year to April.”",
    afterNote:
      "The figure stands. The month is corrected, with a note saying why.",
  },
  "Wait for more evidence": {
    beforeQuote: "“Rents rose 3.8% in the year to May.”",
    beforeNote: "Kept as it was, with its date.",
    afterLabel: "After your review",
    afterQuote: "Pending supporting documentation.",
    afterNote:
      "The claim remains open for reassessment until the permits source is reachable again.",
  },
  "Ask a new question": {
    beforeQuote: "“Rents rose 3.8% in the year to May.”",
    beforeNote: "Kept as it was, with its date.",
    afterLabel: "After your review",
    afterQuote: "New baseline started for the revised scope.",
    afterNote: "The original question is archived as it stood on June 10.",
  },
};

const TEN_DAY_TIMELINE = [
  {
    date: "June 10",
    title: "You finish",
    description:
      "The baseline is saved with three sources, including version 1 of the bulletin.",
  },
  {
    date: "June 18",
    title: "A source is revised",
    description:
      "Version 2 appears. The rent figure is the same, but the month is now April.",
  },
  {
    date: "June 20",
    title: "A check fails",
    description:
      "The permits site does not respond. It is marked unknown, not unchanged.",
  },
  {
    date: "June 21",
    title: "You decide",
    description:
      "You read version 2 and correct the month. The first version of your view is kept.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Is monitoring real time?",
    answer:
      "No. Sources are checked at certain times, not every second. Which sources and how often have not been confirmed.",
  },
  {
    question: "Is a price movement an evidence change?",
    answer:
      "No. Monitoring follows published sources, editions, and methodological notes—not live market prices.",
  },
  {
    question: "What happens when a source is revised?",
    answer:
      "It is flagged as updated with a side-by-side comparison against your baseline so you can inspect the exact change.",
  },
  {
    question: "Can I receive alerts?",
    answer:
      "Email, text, and push notifications have not been confirmed. If any are released, they will be opt-in.",
  },
  {
    question: "Does a flagged change alter my conclusion?",
    answer:
      "Never automatically. Software only surfaces the change; a person decides whether the conclusion still holds.",
  },
];

const NEXT_CARDS = [
  {
    title: "Source Verification",
    description: "Find out who said it first, and when.",
    href: "#source-verification",
    image: "/images/solutions/continuous-monitoring/10.png",
    alt: "Researcher reading a printed source document",
  },
  {
    title: "Cross-Market Research",
    description: "Compare markets on fair terms.",
    href: "#cross-market-research",
    image: "/images/solutions/continuous-monitoring/11.png",
    alt: "Analyst examining data on a monitor",
  },
  {
    title: "Central Bank Research",
    description: "Read decisions at their source.",
    href: "#central-bank-research",
    image: "/images/solutions/continuous-monitoring/12.png",
    alt: "Financial district architecture in daylight",
  },
  {
    title: "Research Updates",
    description: "New, corrected and withdrawn research.",
    href: "#research-updates",
    image: "/images/solutions/continuous-monitoring/13.png",
    alt: "Desk with laptop, notebook, and coffee cup",
  },
];

const NEXT_LINKS = [
  { label: "Independent Researchers", href: "#independent-researchers" },
  { label: "Evidence Standards", href: "#evidence-standards" },
  { label: "Data Sources", href: "#data-sources" },
];

export default function ContinuousMonitoringClosingSections() {
  const [selectedOutcome, setSelectedOutcome] =
    useState<OutcomeKey>("Update the wording");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const activeOutcome = OUTCOMES[selectedOutcome];

  return (
    <>
      {/* 11. Take a step back, then decide (dark navy section bg) */}
      <section className="w-full bg-[#090B24] text-white antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[44px]">
                Take a step back,
                <br />
                then decide.
              </h2>

              <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
                You have read version 2. There are four honest outcomes, and
                only you can choose one.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(Object.keys(OUTCOMES) as OutcomeKey[]).map((key) => {
                  const isActive = key === selectedOutcome;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedOutcome(key)}
                      className={`rounded-xl border px-5 py-4 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? "border-white bg-white text-[#1A1238]"
                          : "border-white/25 bg-transparent text-white hover:border-white/50 hover:bg-white/5"
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/continuous-monitoring/7.png"
                  alt="Analyst reviewing updated version at his workstation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Comparison card */}
          <div className="mt-10 grid overflow-hidden rounded-2xl bg-white text-[#1A1238] lg:grid-cols-2">
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#5B45E0]">
                Your view on June 10
              </p>
              <p className="mt-2 text-lg font-bold tracking-tight sm:text-xl">
                {activeOutcome.beforeQuote}
              </p>
              <p className="mt-1.5 text-sm text-[#6B6F80]">
                {activeOutcome.beforeNote}
              </p>
            </div>

            <div className="bg-[#F2F0FA] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#5B45E0]">
                  {activeOutcome.afterLabel}
                </p>
                <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative
                </span>
              </div>
              <p className="mt-2 text-lg font-bold tracking-tight sm:text-xl">
                {activeOutcome.afterQuote}
              </p>
              <p className="mt-1.5 text-sm text-[#6B6F80]">
                {activeOutcome.afterNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Ten days in the life of one question (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Ten days in the life of one question.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              A made-up example with one revision, one failed check and one
              decision.
            </p>
          </div>

          {/* Horizontal timeline */}
          <div className="relative mt-12">
            <div
              className="absolute left-2 right-2 top-[7px] hidden h-0.5 bg-[#D9D2FF] lg:block"
              aria-hidden="true"
            />
            <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {TEN_DAY_TIMELINE.map((item) => (
                <li key={item.date} className="relative">
                  <span
                    className="relative z-10 block h-4 w-4 rounded-full bg-[#F2B93B]"
                    aria-hidden="true"
                  />
                  <p className="mt-5 text-xs font-semibold text-[#5B45E0]">
                    {item.date}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[#1A1238]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#55596B]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Fictional example banner card */}
          <div className="mt-12 grid overflow-hidden rounded-2xl bg-[#F8F7FC] lg:grid-cols-12">
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
              <div>
                <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                  Fictional example
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#1A1238] sm:text-2xl">
                Where it ended
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#55596B] sm:text-base">
                The claim was corrected to April. The permits source is still
                marked as unknown since June 14, because nobody has been able to
                check it.
              </p>
              <div className="mt-6">
                <Link
                  href="#methodology"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
                >
                  Read the research methodology
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:min-h-[260px]">
              <Image
                src="/images/solutions/continuous-monitoring/8.png"
                alt="Team reviewing reports and laptops at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 13. Monitoring, without the jargon (soft lavender-tinted section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
                Monitoring, without the jargon
              </h2>

              <div className="mt-8 divide-y divide-[#E2DFF0] border-y border-[#E2DFF0]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <span className="text-sm font-bold text-[#1A1238] sm:text-base">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <Minus
                            className="h-5 w-5 shrink-0 text-[#5B45E0]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Plus
                            className="h-5 w-5 shrink-0 text-[#5B45E0]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      {isOpen && (
                        <p className="pb-5 pr-8 text-sm leading-relaxed text-[#55596B]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/continuous-monitoring/9.png"
                  alt="Researcher reviewing notes at a desk with plants"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Where to go next (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl">
            Where to go next
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {NEXT_CARDS.map((card) => (
              <Link key={card.title} href={card.href} className="group block">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 inline-flex items-center gap-1.5 text-base font-bold text-[#1A1238] transition-colors group-hover:text-[#5B45E0]">
                  {card.title}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </h3>
                <p className="mt-1 text-sm text-[#55596B]">
                  {card.description}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            {NEXT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Final CTA banner (dark image section bg) */}
      <section className="relative w-full overflow-hidden bg-[#0D1026] text-white antialiased">
        <div className="absolute inset-0">
          <Image
            src="/images/solutions/continuous-monitoring/14.png"
            alt="Researcher working at multiple monitors"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090B24]/95 via-[#090B24]/75 to-[#090B24]/30" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[50px]">
              Close the file. Come back when it matters.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/80">
              See how a change travels from its source to your decision.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request-access"
                className="rounded-lg bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B45E0]"
              >
                Request Access
              </Link>
              <Link
                href="#monitoring-workflow"
                className="rounded-lg border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                Explore monitoring workflow
              </Link>
            </div>

            <p className="mt-5 text-xs text-white/65">
              Requests are reviewed. Sending one does not guarantee access.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
