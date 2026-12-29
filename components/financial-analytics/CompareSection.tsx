"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type CheckStatus = "fail" | "warn" | "pass";

type CheckRow = {
  label: string;
  state: string;
  detail: string;
  status: CheckStatus;
};

type ComparisonScenario = {
  badgeLabel: string;
  badgeTone: "blocked" | "pass";
  rightIssuer: string;
  rightMeta: string;
  checks: CheckRow[];
  summary: string;
};

const scenarios: Record<"blocked" | "pass", ComparisonScenario> = {
  blocked: {
    badgeLabel: "Not comparable",
    badgeTone: "blocked",
    rightIssuer: "Example Issuer B",
    rightMeta: "Tokyo · JPY · Japanese GAAP",
    checks: [
      {
        label: "Accounting basis:",
        state: "different",
        detail: "U.S. GAAP and Japanese GAAP define this measure differently.",
        status: "fail",
      },
      {
        label: "Period:",
        state: "different",
        detail: "December and March year-ends. Nine months overlap.",
        status: "fail",
      },
      {
        label: "Unit:",
        state: "needs conversion",
        detail: "USD millions and JPY millions.",
        status: "warn",
      },
      {
        label: "Market hours:",
        state: "noted",
        detail: "New York and Tokyo sessions do not overlap.",
        status: "warn",
      },
      {
        label: "Availability:",
        state: "both present",
        detail: "Both filings are on record.",
        status: "pass",
      },
    ],
    summary:
      "Comparison stopped. View each issuer on its own, or choose a measure both report on the same basis.",
  },
  pass: {
    badgeLabel: "Comparable",
    badgeTone: "pass",
    rightIssuer: "Example Issuer C",
    rightMeta: "New York · USD · U.S. GAAP",
    checks: [
      {
        label: "Accounting basis:",
        state: "matched",
        detail: "Both report operating margin under U.S. GAAP.",
        status: "pass",
      },
      {
        label: "Period:",
        state: "matched",
        detail: "Both close fiscal year 2025 on December 31.",
        status: "pass",
      },
      {
        label: "Unit:",
        state: "matched",
        detail: "Both reported in USD millions without conversion.",
        status: "pass",
      },
      {
        label: "Market hours:",
        state: "aligned",
        detail: "Both trade during New York market sessions.",
        status: "pass",
      },
      {
        label: "Availability:",
        state: "both present",
        detail: "Both audited FY2025 filings are on record.",
        status: "pass",
      },
    ],
    summary:
      "All five checks pass. Both series can be viewed together with source links preserved.",
  },
};

const iconMap: Record<CheckStatus, string> = {
  fail: "/images/product/financial-analytics/icon-check-fail.svg",
  warn: "/images/product/financial-analytics/icon-check-warn.svg",
  pass: "/images/product/financial-analytics/icon-check-pass.svg",
};

export default function CompareSection() {
  const [scenario, setScenario] = useState<"blocked" | "pass">("blocked");
  const active = scenarios[scenario];

  return (
    <section id="compare" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Compare across markets only when the numbers truly match.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Five checks run before two instruments share a chart. If one fails,
            the comparison stops and tells you why.
          </p>
        </Reveal>

        <div className="mt-[26px] flex justify-center">
          <div
            role="group"
            aria-label="Example comparison"
            className="inline-flex flex-wrap items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
          >
            {(
              [
                { id: "blocked", label: "Example that is blocked" },
                { id: "pass", label: "Example that passes" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setScenario(btn.id)}
                className={clsx(
                  "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold transition-all",
                  scenario === btn.id
                    ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                    : "text-[#3c4a60] hover:text-[#171334]"
                )}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="relative mt-[24px] grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-0">
            {/* Left City Card */}
            <div className="relative flex min-h-[360px] items-end overflow-hidden rounded-[16px] bg-[#171334] lg:h-[556px]">
              <Image
                src="/images/product/financial-analytics/coverage-listed-companies.webp"
                alt="New York skyline"
                fill
                sizes="(min-width: 1024px) 382px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[40%] to-[#0a1030eb]"
              />
              <div className="relative z-10 px-[24px] pb-[24px] pt-[23px]">
                <h3 className="text-[23px] font-bold leading-[1.3] text-white">
                  Example Issuer A
                </h3>
                <p className="text-[16px] leading-[24.8px] text-white">
                  New York · USD · U.S. GAAP
                </p>
              </div>
            </div>

            {/* Center Overlapping Comparability Card */}
            <div className="relative z-20 lg:-mx-[22px]">
              <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#e1e0ec] bg-white px-[28px] py-[24px] shadow-[0px_24px_30px_rgba(23,19,52,0.2)]">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                    Comparability check
                  </h3>
                  <span
                    className={clsx(
                      "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                      active.badgeTone === "blocked"
                        ? "bg-[#fde5e2] text-[#97231a]"
                        : "bg-[#ddf5e5] text-[#13602f]"
                    )}
                  >
                    {active.badgeLabel}
                  </span>
                </div>

                <ul className="flex flex-col">
                  {active.checks.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-start gap-[14px] border-t border-[#e8e7f1] py-[10px]"
                    >
                      <Image
                        src={iconMap[item.status]}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="mt-[1px] shrink-0"
                      />
                      <div className="flex flex-col gap-[2px]">
                        <p className="text-[16px] leading-[1.4] text-[#171334]">
                          <strong className="font-bold">{item.label}</strong>{" "}
                          {item.state}
                        </p>
                        <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <p
                  className={clsx(
                    "rounded-[10px] px-[16px] py-[13px] text-[15px] font-semibold leading-[1.55]",
                    active.badgeTone === "blocked"
                      ? "bg-[#fde5e2] text-[#171334]"
                      : "bg-[#ddf5e5] text-[#13602f]"
                  )}
                >
                  {active.summary}
                </p>
              </div>
            </div>

            {/* Right City Card */}
            <div className="relative flex min-h-[360px] items-end justify-end overflow-hidden rounded-[16px] bg-[#171334] lg:h-[556px]">
              <Image
                src="/images/product/financial-analytics/compare-tokyo.webp"
                alt="Tokyo street at night with light trails"
                fill
                sizes="(min-width: 1024px) 382px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a1030b8] via-[#0a103026] via-[55%] to-[#0a1030eb]"
              />
              <div className="relative z-10 w-full px-[24px] pb-[24px] pt-[23px] text-right">
                <h3 className="text-[23px] font-bold leading-[1.3] text-white">
                  {active.rightIssuer}
                </h3>
                <p className="text-[16px] leading-[24.8px] text-white">
                  {active.rightMeta}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-[22px] text-center text-[14.5px] leading-[1.5] text-[#56637a]">
          Synthetic issuers, shown for illustration. Comparisons are not
          rankings or recommendations.
        </p>
      </Container>
    </section>
  );
}
