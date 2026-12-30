"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

type WalkthroughStepKey =
  | "1. Find it"
  | "2. Date it"
  | "3. Relate it"
  | "4. Conclude";

const CHANGE_RESPONSES = [
  {
    title: "A new source appears",
    badge: "New",
    badgeClass: "bg-[#DCFCE7] text-[#166534]",
    response: "Read it, then decide how it relates to the claim.",
  },
  {
    title: "A source is revised",
    badge: "Updated",
    badgeClass: "bg-[#E8E4FF] text-[#4A34C9]",
    response:
      "Compare the two editions and see whether the line you cited has changed.",
  },
  {
    title: "A source is withdrawn",
    badge: "Withdrawn",
    badgeClass: "bg-[#FEE2E2] text-[#991B1B]",
    response:
      "Find out why. The claim may still hold, but it needs other support.",
  },
  {
    title: "Nothing has changed",
    badge: "Unchanged",
    badgeClass: "border border-[#CBD5E1] bg-white text-[#475569]",
    response:
      "True only for that source, at the time it was successfully checked.",
  },
] as const;

const WALKTHROUGH_STEPS: Record<
  WalkthroughStepKey,
  {
    label: string;
    title: string;
    detail: string;
  }
> = {
  "1. Find it": {
    label: "Original source",
    title: "Notice 14, version 1",
    detail: "It does say 30 days, in section 2. So far the claim looks right.",
  },
  "2. Date it": {
    label: "Edition check",
    title: "Version 1 was replaced on July 1, 2026",
    detail: "Version 2 is now in force, and its deadline is 20 days.",
  },
  "3. Relate it": {
    label: "Claim relationship",
    title: "Contradicts the current wording",
    detail:
      "Your colleague's 30-day figure matches the superseded edition, not today's rule.",
  },
  "4. Conclude": {
    label: "Recorded outcome",
    title: "Update the claim to 20 days",
    detail: "Keep version 1 in the archive note, and cite version 2 section 2.",
  },
};

const FAQ_ITEMS = [
  {
    question: "What is source verification?",
    answer:
      "It means checking where a claim comes from: who published it, which edition it is, when it applied and what it really says. It does not prove that the claim is true.",
  },
  {
    question: 'What does a status like "Checked" mean?',
    answer:
      "It means that specific check was completed for the recorded edition. It is a list of what was done, not a score or guarantee.",
  },
  {
    question: "Are AI summaries sources?",
    answer:
      "No. A summary can point you to a document, but the underlying published edition and its access rules remain the source.",
  },
  {
    question: "Can I open every document?",
    answer:
      "No. Access depends on publisher rights and entitlements; restricted or unavailable items stay visible with their limits noted.",
  },
  {
    question: "What happens when a document is revised?",
    answer:
      "The earlier edition stays in the record so past research still makes sense, and claims relying on it are flagged for review.",
  },
] as const;

const NEXT_CARDS = [
  {
    title: "Independent Researchers",
    description: "A four-step way to check any claim.",
    href: "#independent-researchers",
    image: "/images/solutions/source-verification/11.png",
    alt: "Researcher seated in a sunlit room reviewing notes",
  },
  {
    title: "Cross-Market Research",
    description: "Compare markets on fair terms.",
    href: "#cross-market-research",
    image: "/images/solutions/source-verification/12.png",
    alt: "Stone bridge and waterfront buildings at sunset",
  },
  {
    title: "Continuous Monitoring",
    description: "See what changed after you finished.",
    href: "#continuous-monitoring",
    image: "/images/solutions/source-verification/13.png",
    alt: "Laptop and flowers on a white desk",
  },
  {
    title: "Central Bank Research",
    description: "Read decisions at their source.",
    href: "#central-bank-research",
    image: "/images/solutions/source-verification/14.png",
    alt: "Classical arched hall interior",
  },
] as const;

const FOOTER_LINKS = [
  { label: "Evidence Standards", href: "#evidence-standards" },
  { label: "Data Sources", href: "#data-sources" },
  { label: "Data Rights", href: "#data-rights" },
  { label: "Compliance Disclosures", href: "#compliance-disclosures" },
] as const;

export default function SourceVerificationClosingSections() {
  const [selectedStep, setSelectedStep] =
    useState<WalkthroughStepKey>("1. Find it");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const activeStep = WALKTHROUGH_STEPS[selectedStep];

  return (
    <>
      {/* 11. When a source changes (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
              When a source changes, the claims that lean on it need another
              look.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              Each kind of change asks for a different response. A person
              decides what it means for the claim.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3]">
            {CHANGE_RESPONSES.map((row) => (
              <div
                key={row.title}
                className="grid grid-cols-1 items-center gap-3 py-5 md:grid-cols-[260px_140px_1fr] md:gap-6"
              >
                <p className="text-sm font-bold text-[#1A1238]">{row.title}</p>
                <div>
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${row.badgeClass}`}
                  >
                    {row.badge}
                  </span>
                </div>
                <p className="text-sm text-[#55596B]">{row.response}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B6F80] sm:text-sm">
            <p>This page does not offer alerts or automatic corrections.</p>
            <Link
              href="#continuous-monitoring"
              className="inline-flex items-center gap-1.5 font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
            >
              See how Continuous Monitoring works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. One claim, checked from start to finish (deep indigo section bg) */}
      <section className="w-full bg-[#120729] text-white antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/source-verification/9.png"
                  alt="Analyst checking claim records across monitors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                Fictional example
              </span>

              <h2 className="mt-4 max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[44px]">
                One claim, checked from start to finish.
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                A colleague writes: &ldquo;The reporting deadline is 30
                days.&rdquo; Is that right? Follow the check.
              </p>

              <div className="mt-7 rounded-2xl bg-white p-6 text-[#1A1238] shadow-lg sm:p-7">
                <p className="text-xs font-semibold text-[#5B45E0]">
                  {activeStep.label}
                </p>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl">
                  {activeStep.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#6B6F80]">
                  {activeStep.detail}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(WALKTHROUGH_STEPS) as WalkthroughStepKey[]).map(
              (step) => {
                const active = step === selectedStep;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setSelectedStep(step)}
                    className={`rounded-xl border px-5 py-4 text-left text-sm font-bold transition-colors ${
                      active
                        ? "border-white bg-white text-[#1A1238]"
                        : "border-white/20 bg-white/5 text-white hover:border-white/40 hover:bg-white/10"
                    }`}
                  >
                    {step}
                  </button>
                );
              },
            )}
          </div>

          <div className="mt-6">
            <Link
              href="#six-questions"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C4BAFF] transition-colors hover:text-white sm:text-sm"
            >
              Back to the six questions
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Source verification, in plain terms (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
                Source verification, in plain terms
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
                  src="/images/solutions/source-verification/10.png"
                  alt="Researcher reviewing notes in front of glass partitions"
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
            {FOOTER_LINKS.map((link) => (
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
      <section className="relative w-full overflow-hidden bg-[#080B1A] text-white antialiased">
        <div className="absolute inset-0">
          <Image
            src="/images/solutions/cross-market-research/22.png"
            alt="Researcher working at dual displays"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060916]/95 via-[#060916]/75 to-[#060916]/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[50px]">
              Follow a claim back to daylight.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/80">
              Try the six questions on something you read this week.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request-access"
                className="rounded-lg bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B45E0]"
              >
                Request Access
              </Link>
              <Link
                href="#verification-workflow"
                className="rounded-lg border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                Explore verification workflow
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
