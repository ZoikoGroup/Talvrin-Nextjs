"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ArrowLeftRight,
  Clock,
  Lock,
  BookOpen,
  ArrowRight,
} from "lucide-react";

type ComparisonPairKey =
  | "Two price indexes with the same basket"
  | "Price change and total return"
  | "Percent and percentage points"
  | "Before and after inflation";

const COMPARISON_RULES = [
  {
    title: "Different periods",
    description: "One figure covers March to May. Another covers a full year.",
    cta: "Match the dates",
    href: "#match-the-dates",
    icon: Calendar,
  },
  {
    title: "Different currencies and units",
    description: "A rise in one currency can be a fall in another.",
    cta: "Convert with care",
    href: "#convert-with-care",
    icon: ArrowLeftRight,
  },
  {
    title: "Different market hours",
    description: "One market closes before another opens.",
    cta: "Find a shared window",
    href: "#find-a-shared-window",
    icon: Clock,
  },
  {
    title: "Different rights",
    description: "You may be allowed to see one source but not the other.",
    cta: "Trace each source",
    href: "#trace-each-source",
    icon: Lock,
  },
  {
    title: "Different definitions",
    description:
      'The same word can cover different things. "Prices" may or may not include rent.',
    cta: "Compare definitions",
    href: "#compare-definitions",
    icon: BookOpen,
  },
];

const SCOPE_ROWS = [
  { label: "Markets", value: "Example Market A and Example Market B" },
  { label: "What is measured", value: "Consumer price index, all items" },
  { label: "Period", value: "March to May 2026" },
  { label: "Starting idea", value: "Prices rose faster in Market A" },
  {
    label: "Left out",
    value: "Market C, which only publishes yearly figures",
  },
  { label: "Not asked", value: "What anyone should buy or sell" },
];

const COMPARISON_STEPS = [
  {
    step: "1",
    title: "Define",
    description: "Fix the question, the period and what is out of scope.",
  },
  {
    step: "2",
    title: "Discover",
    description: "Find the original source in each market.",
  },
  {
    step: "3",
    title: "Classify",
    description: "Note what each figure measures, and in what unit.",
  },
  {
    step: "4",
    title: "Align",
    description: "Match dates, hours and currencies.",
  },
  {
    step: "5",
    title: "Compare",
    description: "Put only the matching figures together.",
  },
  {
    step: "6",
    title: "Qualify",
    description: "Say what is missing and what else could explain it.",
  },
  {
    step: "7",
    title: "Revisit",
    description: "Look again if a source changes.",
  },
];

const COVERAGE_CATEGORIES = [
  {
    title: "Macro and policy",
    description: "Prices, growth, rates and rules",
    image: "/images/solutions/cross-market-research/6.png",
    alt: "Historic canal bridge between stone buildings",
    colSpan: "lg:col-span-4",
  },
  {
    title: "Company shares",
    description: "Issuers and exchanges",
    image: "/images/solutions/cross-market-research/7.png",
    alt: "Modern glass facade lit in violet and blue",
    colSpan: "lg:col-span-4",
  },
  {
    title: "Bonds",
    description: "Government and company debt",
    image: "/images/solutions/cross-market-research/8.png",
    alt: "Arched classical hall interior",
    colSpan: "lg:col-span-4",
  },
  {
    title: "Currencies",
    description: "Exchange rates and fixings",
    image: "/images/solutions/cross-market-research/9.png",
    alt: "Neon-lit city street in rain",
    colSpan: "lg:col-span-3",
  },
  {
    title: "Digital assets",
    description: "Coins, tokens and stablecoins",
    image: "/images/solutions/cross-market-research/10.png",
    alt: "Banknote beside a gold digital asset coin",
    colSpan: "lg:col-span-3",
  },
  {
    title: "Funds",
    description: "A mix of holdings, each with its own rules",
    image: "/images/solutions/cross-market-research/11.png",
    alt: "Fanned color swatches representing diversified holdings",
    colSpan: "lg:col-span-6",
  },
];

const COMPARISON_PAIRS: Record<
  ComparisonPairKey,
  {
    status: string;
    leftLabel: string;
    leftValue: string;
    leftSub: string;
    rightLabel: string;
    rightValue: string;
    rightSub: string;
    verdictBold: string;
    verdictText: string;
  }
> = {
  "Two price indexes with the same basket": {
    status: "Comparable with caveats",
    leftLabel: "Index A",
    leftValue: "+2.1%",
    leftSub: "Spring basket, local currency",
    rightLabel: "Index B",
    rightValue: "+1.4%",
    rightSub: "Spring basket, local currency",
    verdictBold: "Check currency and dates first.",
    verdictText:
      "Even with the same basket, FX shifts and collection weeks can still move the gap.",
  },
  "Price change and total return": {
    status: "Cannot compare",
    leftLabel: "Fund index A",
    leftValue: "+6.0%",
    leftSub: "Price change only",
    rightLabel: "Fund index B",
    rightValue: "+7.5%",
    rightSub: "Includes payouts to holders",
    verdictBold: "Keep them apart.",
    verdictText:
      "B counts income that A leaves out, so the gap says nothing about which did better.",
  },
  "Percent and percentage points": {
    status: "Cannot compare",
    leftLabel: "Series A",
    leftValue: "+15%",
    leftSub: "Relative change from base",
    rightLabel: "Series B",
    rightValue: "+1.5 pp",
    rightSub: "Difference between two rates",
    verdictBold: "Different scales.",
    verdictText:
      "A percentage compares a value to its own past; percentage points measure a spread.",
  },
  "Before and after inflation": {
    status: "Cannot compare",
    leftLabel: "Nominal series",
    leftValue: "+5.2%",
    leftSub: "Unadjusted for price changes",
    rightLabel: "Real series",
    rightValue: "+1.9%",
    rightSub: "Deflated by CPI",
    verdictBold: "Do not subtract directly.",
    verdictText:
      "Comparing nominal figures in one market to real figures in another mixes two bases.",
  },
};

export default function CrossMarketResearchSections() {
  const [selectedPair, setSelectedPair] = useState<ComparisonPairKey>(
    "Price change and total return",
  );

  const activePair = COMPARISON_PAIRS[selectedPair];

  return (
    <>
      {/* 2. Two charts side by side (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Two charts side by side are not a comparison.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              Five things can make similar-looking figures mean different
              things. Each links to the rule that deals with it.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMPARISON_RULES.map((rule, idx) => {
              const Icon = rule.icon;
              const spanClass = idx >= 3 ? "lg:col-span-1.5" : "";
              return (
                <div
                  key={rule.title}
                  className={`flex flex-col justify-between rounded-2xl bg-[#F8F7FC] p-6 sm:p-7 ${spanClass}`}
                >
                  <div>
                    <Icon
                      className="h-6 w-6 text-[#6F5BFF]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="mt-5 text-base font-bold text-[#1A1238]">
                      {rule.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#55596B]">
                      {rule.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <Link
                      href={rule.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
                    >
                      {rule.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Start with the question (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-md text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Start with the question, not the chart.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              A clear question tells you which figures belong, and which to
              leave out before you see the result.
            </p>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-xs lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full lg:col-span-5 lg:aspect-auto lg:min-h-[380px]">
              <Image
                src="/images/solutions/cross-market-research/4.png"
                alt="Researchers collaborating around laptops at a table"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div>
                <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative scope
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-[#1A1238] sm:text-2xl">
                Did shop prices rise faster in Market A or Market B this spring?
              </h3>

              <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3] text-sm">
                {SCOPE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="text-[#6B6F80]">{row.label}</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Seven steps from a question to a fair comparison (white section bg) */}
      <section
        id="cross-market-workflow"
        className="w-full bg-white text-[#1A1238] antialiased"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Seven steps from a question to a fair comparison.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              The comparison itself comes fifth. Most of the work is making sure
              it is worth doing.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {COMPARISON_STEPS.map((item) => (
              <li key={item.step} className="border-t-2 border-[#6F5BFF] pt-5">
                <p className="text-lg font-bold text-[#6F5BFF]">{item.step}</p>
                <h3 className="mt-2.5 text-base font-bold text-[#1A1238]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#55596B]">
                  {item.description}
                </p>
              </li>
            ))}

            <li className="flex items-end">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/cross-market-research/5.png"
                  alt="Analyst reviewing market notes on a laptop"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* 5. What could be compared (soft lavender section bg) */}
      <section
        id="market-coverage"
        className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              What could be compared, once coverage is confirmed.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              These are the kinds of market this page is about. None is listed
              as supported until its sources and rights are approved.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {COVERAGE_CATEGORIES.map((item) => (
              <div
                key={item.title}
                className={`group relative min-h-[220px] overflow-hidden rounded-2xl bg-[#0D1026] text-white ${item.colSpan}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#090B24]/90 via-[#090B24]/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative flex h-full flex-col justify-end p-6">
                  <h3 className="text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {item.description}
                  </p>
                  <div className="mt-4">
                    <span className="inline-flex rounded-md bg-white px-3 py-1 text-xs font-semibold text-[#1A1238]">
                      Not yet confirmed
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Same shape. Same name. Not the same thing. (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                Same shape.
                <br />
                Same name. Not
                <br />
                the same thing.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#55596B] sm:text-base">
                Eight cups, eight different drinks. Figures work the same way,
                so check what is inside first. Choose a pair,
              </p>

              <div className="relative mt-7 aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/cross-market-research/12.png"
                  alt="Analyst examining charts in front of a whiteboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-2 rounded-2xl bg-[#F8F7FC] p-3">
                {(Object.keys(COMPARISON_PAIRS) as ComparisonPairKey[]).map(
                  (pair) => {
                    const active = pair === selectedPair;
                    return (
                      <button
                        key={pair}
                        type="button"
                        onClick={() => setSelectedPair(pair)}
                        className={`w-full rounded-xl px-5 py-3.5 text-left text-sm font-bold transition-colors ${
                          active
                            ? "border border-[#6F5BFF] bg-white text-[#1A1238] shadow-xs"
                            : "border border-transparent bg-transparent text-[#1A1238] hover:bg-white/60"
                        }`}
                      >
                        {pair}
                      </button>
                    );
                  },
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#FEE2E2] px-3 py-1 text-xs font-semibold text-[#991B1B]">
                  {activePair.status}
                </span>
                <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                <div className="rounded-2xl bg-[#F8F7FC] p-6">
                  <p className="text-xs font-semibold text-[#55596B]">
                    {activePair.leftLabel}
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#1A1238]">
                    {activePair.leftValue}
                  </p>
                  <p className="mt-1 text-xs text-[#6B6F80]">
                    {activePair.leftSub}
                  </p>
                </div>

                <span className="text-center text-xs font-medium text-[#6B6F80]">
                  and
                </span>

                <div className="rounded-2xl bg-[#F8F7FC] p-6">
                  <p className="text-xs font-semibold text-[#55596B]">
                    {activePair.rightLabel}
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#1A1238]">
                    {activePair.rightValue}
                  </p>
                  <p className="mt-1 text-xs text-[#6B6F80]">
                    {activePair.rightSub}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#55596B]">
                <span className="font-bold text-[#1A1238]">
                  {activePair.verdictBold}
                </span>{" "}
                {activePair.verdictText}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
