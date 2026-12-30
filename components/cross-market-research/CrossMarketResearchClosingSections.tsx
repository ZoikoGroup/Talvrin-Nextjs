"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus } from "lucide-react";

type CurrencyMode = "Show in US dollars" | "Original only";
type ScaleView = "Chart" | "Table";
type EvidenceLayer =
  | "Observed"
  | "Adjusted"
  | "Interpreted"
  | "Also possible"
  | "Missing";

const CURRENCY_ROWS = [
  {
    market: "Market A",
    original: "120.00 EUR",
    conversion: "1 EUR = 1.2500 USD",
    converted: "150.00 USD",
    status: "ok" as const,
  },
  {
    market: "Market B",
    original: "15,000 JPY",
    conversion: "1 JPY = 0.0080 USD",
    converted: "120.00 USD",
    status: "ok" as const,
  },
  {
    market: "Market C",
    original: "90.00 GBP",
    conversion: "No approved rate for this date",
    converted: "Unavailable",
    status: "missing" as const,
  },
];

const SCALE_TABLE_ROWS = [
  { month: "Jan", marketA: "100.0", marketB: "100.0" },
  { month: "Feb", marketA: "101.5", marketB: "100.2" },
  { month: "Mar", marketA: "103.0", marketB: "100.8" },
  { month: "Apr", marketA: "104.1", marketB: "101.5" },
  { month: "May", marketA: "105.2", marketB: "102.2" },
  { month: "Jun", marketA: "105.0", marketB: "102.6" },
];

const PAPER_TRAIL_ROWS = [
  {
    source: "Consumer prices, May 2026",
    edition: "Statistics Office A, original",
    where: "Table 2, all items",
    period: "Mar to May 2026",
    published: "Jun 12, 2026",
    access: "Public",
    effect: "Supports",
  },
  {
    source: "Price index bulletin, version 2",
    edition: "Statistics Office B, original",
    where: "Page 4, all items",
    period: "Mar to May 2026",
    published: "Jun 16, 2026",
    access: "Public",
    effect: "Supports",
  },
  {
    source: "Household price survey",
    edition: "Example University",
    where: "Chart 5",
    period: "Apr to Jun 2026",
    published: "Jul 2, 2026",
    access: "Details only",
    effect: "Contradicts",
  },
  {
    source: "Note on sales tax",
    edition: "Finance Ministry A",
    where: "Section 1",
    period: "From Mar 1, 2026",
    published: "Feb 10, 2026",
    access: "Public",
    effect: "Adds context",
  },
];

const EVIDENCE_LAYERS: Record<EvidenceLayer, { quote: string; note: string }> =
  {
    Observed: {
      quote: "“Market A index moved from 100.0 to 105.0; Market B to 102.6.”",
      note: "Reported values as published. No explanation attached.",
    },
    Adjusted: {
      quote: "“Converted to a common index base of 100 in January.”",
      note: "Rescaled for relative movement only; does not compare price levels.",
    },
    Interpreted: {
      quote: "“The new tax may explain the difference.”",
      note: "One reading. The timing fits, but timing alone does not prove a cause.",
    },
    "Also possible": {
      quote:
        "“Different seasonal baskets or collection weeks may account for part of the gap.”",
      note: "Competing explanations stay visible alongside the main reading.",
    },
    Missing: {
      quote: "“Market C has no monthly series for this window.”",
      note: "Omissions are recorded explicitly instead of interpolated.",
    },
  };

const RESEARCH_VIEW_DETAILS = [
  { label: "Scope", value: "Markets A and B, March to May 2026" },
  { label: "Editions used", value: "A: June 12. B: version 2, June 16" },
  { label: "Left out", value: "Market C, yearly figures only" },
  { label: "Reviewed", value: "Jun 20, 2026" },
  { label: "Conclusion", value: "Supported by both statistics offices" },
];

const CHANGES_SINCE_REVIEW = [
  {
    badge: "New",
    badgeClass: "bg-[#DCFCE7] text-[#166534]",
    date: "Jul 2, 2026",
    title: "Household price survey",
    detail: "Covers a slightly different period and points the other way.",
  },
  {
    badge: "Updated",
    badgeClass: "bg-[#E8E4FF] text-[#4A34C9]",
    date: "Jul 14, 2026",
    title: "Consumer prices, Market A",
    detail:
      "The May figure was revised. The view still shows the June 12 edition.",
  },
  {
    badge: "Withdrawn",
    badgeClass: "bg-[#FEE2E2] text-[#991B1B]",
    date: "Jul 15, 2026",
    title: "Retail blog post",
    detail: "Removed by its author. It was background only.",
  },
];

const POLICY_STEPS = [
  {
    num: "1",
    title: "Use the right notice",
    detail:
      "Notice A set the policy for April. A revised version moved it to May, so May is the month to study.",
  },
  {
    num: "2",
    title: "Compare what matches",
    detail:
      "Indexes A and B use the same basis and the same month. They can share a chart.",
  },
  {
    num: "3",
    title: "Leave out what does not",
    detail:
      "Market C only has a yearly figure. It is listed as left out, with the reason beside it.",
  },
];

const FAQ_ITEMS = [
  {
    question: "Can every market be compared?",
    answer:
      "No. Two figures need the same definition, period and unit, or a stated way to line them up. If they cannot be matched, they are left out and the reason is given.",
  },
  {
    question: "How are currencies handled?",
    answer:
      "Converted figures are shown alongside the original source currency using dated, approved rates. Missing rates leave the converted value unavailable.",
  },
  {
    question: "Which date is used?",
    answer:
      "Each record preserves publication date, period covered, and review date separately so revisions never overwrite earlier editions.",
  },
  {
    question: "Are AI summaries evidence?",
    answer:
      "No. Summaries are aids for navigation; the underlying source edition, scope, and access rules remain the evidence.",
  },
  {
    question: "Can I monitor a comparison?",
    answer:
      "Yes—when underlying sources revise, withdraw, or go offline, the comparison can be flagged for human reassessment.",
  },
];

const NEXT_CARDS = [
  {
    title: "Source Verification",
    description: "Find out who said it first, and when.",
    href: "#source-verification",
    image: "/images/solutions/cross-market-research/18.png",
    alt: "Researcher examining a printed source",
  },
  {
    title: "Currencies & FX",
    description: "How exchange rates are read and timed.",
    href: "#currencies-fx",
    image: "/images/solutions/cross-market-research/19.png",
    alt: "Historic canal-side buildings under a bright sky",
  },
  {
    title: "Digital Assets",
    description: "Coins and tokens, with their identity checked.",
    href: "#digital-assets",
    image: "/images/solutions/cross-market-research/20.png",
    alt: "Banknote beside a gold digital asset coin",
  },
  {
    title: "Central Bank Research",
    description: "Read decisions at their source.",
    href: "#central-bank-research",
    image: "/images/solutions/cross-market-research/21.png",
    alt: "Arched classical hall interior",
  },
];

const FOOTER_LINKS = [
  { label: "Continuous Monitoring", href: "#continuous-monitoring" },
  { label: "Financial Analytics", href: "#financial-analytics" },
  { label: "Evidence Standards", href: "#evidence-standards" },
];

export default function CrossMarketResearchClosingSections() {
  const [currencyMode, setCurrencyMode] =
    useState<CurrencyMode>("Show in US dollars");
  const [scaleView, setScaleView] = useState<ScaleView>("Chart");
  const [evidenceLayer, setEvidenceLayer] =
    useState<EvidenceLayer>("Interpreted");
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  const activeLayer = EVIDENCE_LAYERS[evidenceLayer];

  return (
    <>
      {/* 7. Convert the currency. Keep the original. (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-md text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Convert the currency. Keep the original.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              The converted figure is ours. The original belongs to the source,
              so it never disappears.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
              {(["Show in US dollars", "Original only"] as CurrencyMode[]).map(
                (mode) => {
                  const active = mode === currencyMode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCurrencyMode(mode)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "bg-white text-[#5B45E0] shadow-xs"
                          : "text-[#55596B] hover:text-[#1A1238]"
                      }`}
                    >
                      {mode}
                    </button>
                  );
                },
              )}
            </div>

            <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
              Illustrative rates
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3]">
            {CURRENCY_ROWS.map((row) => (
              <div
                key={row.market}
                className={`grid grid-cols-1 items-center gap-4 py-6 ${
                  currencyMode === "Show in US dollars"
                    ? "md:grid-cols-[160px_1fr_1.2fr_180px]"
                    : "md:grid-cols-[160px_1fr_1.2fr]"
                }`}
              >
                <p className="text-sm font-bold text-[#1A1238]">{row.market}</p>
                <div>
                  <p className="text-xs text-[#6B6F80]">Original</p>
                  <p className="mt-0.5 text-lg font-bold tracking-tight text-[#1A1238]">
                    {row.original}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B6F80]">How it is converted</p>
                  <p className="mt-0.5 text-sm text-[#55596B]">
                    {row.conversion}
                  </p>
                </div>
                {currencyMode === "Show in US dollars" && (
                  <div className="md:text-right">
                    <p className="text-xs text-[#6B6F80]">In US dollars</p>
                    <p
                      className={`mt-0.5 text-lg font-bold tracking-tight ${
                        row.status === "missing"
                          ? "text-[#991B1B]"
                          : "text-[#5B45E0]"
                      }`}
                    >
                      {row.converted}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#6B6F80]">
            Rates are mid-market, dated May 29, 2026, and rounded to 2 decimal
            places after converting. If a rate is missing, the converted figure
            is missing too.
          </p>
        </div>
      </section>

      {/* 8. Two markets on one scale (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Two markets on one scale, and one left off it.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              Both lines start at 100 in January, so you can compare how much
              prices moved. You cannot compare how expensive each market is.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E6E4F0] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#55596B] sm:text-sm">
                <span className="inline-flex items-center gap-2">
                  <span className="h-0.5 w-4 bg-[#5B45E0]" />
                  Market A
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-0.5 w-4 border-t-2 border-dashed border-[#A16207]" />
                  Market B
                </span>
                <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative data
                </span>
              </div>

              <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
                {(["Chart", "Table"] as ScaleView[]).map((view) => {
                  const active = view === scaleView;
                  return (
                    <button
                      key={view}
                      type="button"
                      onClick={() => setScaleView(view)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "bg-white text-[#5B45E0] shadow-xs"
                          : "text-[#55596B] hover:text-[#1A1238]"
                      }`}
                    >
                      {view}
                    </button>
                  );
                })}
              </div>
            </div>

            {scaleView === "Chart" ? (
              <div className="mt-8 overflow-x-auto">
                <div className="min-w-[600px]">
                  <svg
                    viewBox="0 0 760 240"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Indexed price movement from January to June for Market A and Market B"
                  >
                    <line
                      x1="60"
                      y1="30"
                      x2="680"
                      y2="30"
                      stroke="#ECEAF3"
                      strokeWidth="1"
                    />
                    <line
                      x1="60"
                      y1="85"
                      x2="680"
                      y2="85"
                      stroke="#ECEAF3"
                      strokeWidth="1"
                    />
                    <line
                      x1="60"
                      y1="140"
                      x2="680"
                      y2="140"
                      stroke="#ECEAF3"
                      strokeWidth="1"
                    />
                    <line
                      x1="60"
                      y1="195"
                      x2="680"
                      y2="195"
                      stroke="#ECEAF3"
                      strokeWidth="1"
                    />

                    <text x="16" y="34" fill="#6B6F80" fontSize="12">
                      106
                    </text>
                    <text x="16" y="89" fill="#6B6F80" fontSize="12">
                      104
                    </text>
                    <text x="16" y="144" fill="#6B6F80" fontSize="12">
                      102
                    </text>
                    <text x="16" y="199" fill="#6B6F80" fontSize="12">
                      100
                    </text>

                    <polyline
                      fill="none"
                      stroke="#5B45E0"
                      strokeWidth="2.5"
                      points="60,195 184,154 308,112 432,82 556,52 680,58"
                    />
                    <polyline
                      fill="none"
                      stroke="#A16207"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                      points="60,195 184,190 308,173 432,154 556,135 680,124"
                    />

                    <text
                      x="692"
                      y="62"
                      fill="#5B45E0"
                      fontSize="12"
                      fontWeight="700"
                    >
                      A 105.0
                    </text>
                    <text
                      x="692"
                      y="128"
                      fill="#854D0E"
                      fontSize="12"
                      fontWeight="700"
                    >
                      B 102.6
                    </text>

                    {[
                      { label: "Jan", x: 60 },
                      { label: "Feb", x: 184 },
                      { label: "Mar", x: 308 },
                      { label: "Apr", x: 432 },
                      { label: "May", x: 556 },
                      { label: "Jun", x: 680 },
                    ].map((tick) => (
                      <text
                        key={tick.label}
                        x={tick.x}
                        y="228"
                        textAnchor="middle"
                        fill="#6B6F80"
                        fontSize="12"
                      >
                        {tick.label}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            ) : (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#ECEAF3] text-xs font-semibold text-[#6B6F80]">
                      <th className="py-3 pr-4">Month</th>
                      <th className="py-3 px-4">Market A (Jan = 100)</th>
                      <th className="py-3 pl-4">Market B (Jan = 100)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECEAF3]">
                    {SCALE_TABLE_ROWS.map((r) => (
                      <tr key={r.month}>
                        <td className="py-3 pr-4 font-semibold text-[#1A1238]">
                          {r.month}
                        </td>
                        <td className="py-3 px-4 text-[#5B45E0] font-semibold">
                          {r.marketA}
                        </td>
                        <td className="py-3 pl-4 text-[#854D0E] font-semibold">
                          {r.marketB}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Market C left-out card */}
          <div className="mt-4 grid overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white sm:grid-cols-12">
            <div className="relative aspect-[16/9] sm:col-span-3 sm:aspect-auto sm:min-h-[112px]">
              <Image
                src="/images/solutions/cross-market-research/14.png"
                alt="Monochrome city skyline and highway"
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover grayscale"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:col-span-9 sm:px-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-base font-bold text-[#1A1238]">Market C</h3>
                <span className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#475569]">
                  Left out
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#55596B]">
                It publishes one figure a year, so there is nothing to place on
                a monthly chart. It is shown here so you know it was considered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Every figure keeps its paper trail (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
              Every figure keeps its paper trail.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
              The claim: &ldquo;Prices rose faster in Market A than in Market B
              this spring.&rdquo; Here is what stands behind it, and what stands
              against it.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto border-y border-[#ECEAF3]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#ECEAF3] text-xs font-semibold text-[#55596B]">
                  <th className="py-4 pr-4">Source</th>
                  <th className="py-4 px-4">Where to look</th>
                  <th className="py-4 px-4">Period</th>
                  <th className="py-4 px-4">Published</th>
                  <th className="py-4 px-4">Access</th>
                  <th className="py-4 pl-4 text-right">Effect on the claim</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEAF3]">
                {PAPER_TRAIL_ROWS.map((row) => (
                  <tr key={row.source}>
                    <td className="py-4 pr-4">
                      <p className="font-bold text-[#1A1238]">{row.source}</p>
                      <p className="mt-0.5 text-xs text-[#6B6F80]">
                        {row.edition}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-[#55596B]">{row.where}</td>
                    <td className="py-4 px-4 text-[#55596B]">{row.period}</td>
                    <td className="py-4 px-4 text-[#55596B]">
                      {row.published}
                    </td>
                    <td className="py-4 px-4 text-[#55596B]">{row.access}</td>
                    <td className="py-4 pl-4 text-right">
                      {row.effect === "Supports" && (
                        <span className="inline-flex rounded-md bg-[#DCFCE7] px-2.5 py-1 text-xs font-semibold text-[#166534]">
                          Supports
                        </span>
                      )}
                      {row.effect === "Contradicts" && (
                        <span className="inline-flex rounded-md bg-[#FEE2E2] px-2.5 py-1 text-xs font-semibold text-[#991B1B]">
                          Contradicts
                        </span>
                      )}
                      {row.effect === "Adds context" && (
                        <span className="inline-flex rounded-md bg-[#E8E4FF] px-2.5 py-1 text-xs font-semibold text-[#4A34C9]">
                          Adds context
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6F80] sm:text-sm">
              <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                Illustrative
              </span>
              <span>The household survey disagrees, so it stays in view.</span>
            </div>

            <Link
              href="#how-sources-are-verified"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
            >
              See how sources are verified
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Moving together is not the same (full-bleed dark photo section bg) */}
      <section className="relative w-full overflow-hidden bg-[#0D1620] text-white antialiased">
        <div className="absolute inset-0">
          <Image
            src="/images/solutions/cross-market-research/15.png"
            alt="Mountain peaks reflected over dark water"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#09111A]/75 via-[#09111A]/65 to-[#09111A]/85" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
            Illustrative
          </span>

          <h2 className="mt-5 max-w-2xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[46px]">
            Moving together is not the same as moving each other.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            The reflection follows the mountain, but it did not build it. Keep
            what you measured apart from what you think it means.
          </p>

          <div className="mt-8 grid grid-cols-2 overflow-hidden rounded-xl border border-white/25 bg-[#0A101A]/75 backdrop-blur-xs sm:grid-cols-5">
            {(Object.keys(EVIDENCE_LAYERS) as EvidenceLayer[]).map((layer) => {
              const active = layer === evidenceLayer;
              return (
                <button
                  key={layer}
                  type="button"
                  onClick={() => setEvidenceLayer(layer)}
                  className={`border-b border-white/15 px-4 py-3.5 text-sm font-semibold transition-colors sm:border-b-0 sm:border-r last:border-r-0 ${
                    active
                      ? "bg-white text-[#1A1238]"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {layer}
                </button>
              );
            })}
          </div>

          <div className="mt-7">
            <p className="text-xl font-bold tracking-tight sm:text-2xl">
              {activeLayer.quote}
            </p>
            <p className="mt-1.5 text-sm text-white/75">{activeLayer.note}</p>
          </div>
        </div>
      </section>

      {/* 11. A record you can come back to (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
              A record you can come back to.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
              What was asked, which editions were used and what has changed
              since. The original view is never overwritten.
            </p>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-xs lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#1A1238]">
                  Research view
                </h3>
                <span className="rounded-md border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#475569]">
                  Needs another look
                </span>
              </div>

              <p className="mt-3 text-base font-bold text-[#1A1238]">
                Did shop prices rise faster in Market A or Market B this spring?
              </p>

              <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3] text-sm">
                {RESEARCH_VIEW_DETAILS.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr]"
                  >
                    <dt className="text-[#6B6F80]">{item.label}</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#F2F0FA] p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[#1A1238]">
                  Changes since the review
                </h3>
                <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative
                </span>
              </div>

              <ul className="mt-6 divide-y divide-[#E2DFF0] border-t border-[#E2DFF0]">
                {CHANGES_SINCE_REVIEW.map((item) => (
                  <li key={item.title} className="py-5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-md px-2.5 py-0.5 text-xs font-semibold ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                      <span className="text-xs text-[#6B6F80]">
                        {item.date}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm font-bold text-[#1A1238]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#55596B] sm:text-sm">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B6F80] sm:text-sm">
            <p>Saving views and automatic updates have not been confirmed.</p>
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

      {/* 12. A policy changed. Did both markets react? (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                Fictional example
              </span>

              <h2 className="mt-5 max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                A policy changed. Did both markets react?
              </h2>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
                Three steps show how one comparison survives and another does
                not.
              </p>

              <ol className="mt-8 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3]">
                {POLICY_STEPS.map((step) => (
                  <li key={step.num} className="flex items-start gap-4 py-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E8E4FF] text-xs font-bold text-[#5B45E0]">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#1A1238] sm:text-base">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#55596B] sm:text-sm">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/cross-market-research/16.png"
                  alt="Analyst reviewing market data at a desk lamp"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Comparing markets, answered simply (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
                Comparing markets, answered simply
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
                  src="/images/solutions/cross-market-research/17.png"
                  alt="Analyst examining research notes in front of charts"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-right"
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
            alt="Researcher working across dual monitors"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060916]/95 via-[#060916]/75 to-[#060916]/25" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 lg:py-28">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[50px]">
              Two markets. One fair question.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/80">
              Start with the seven steps, or check how definitions are matched.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#request-access"
                className="rounded-lg bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B45E0]"
              >
                Request Access
              </Link>
              <Link
                href="#cross-market-workflow"
                className="rounded-lg border border-white/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                Explore cross-market workflow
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
