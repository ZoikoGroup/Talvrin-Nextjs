"use client";

import { useState } from "react";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, SectionIntro, SegmentedControl } from "./shared";

/** Month offsets count from January 2025; `end` is exclusive. */
const MONTHS = 18;
const AXIS_MIN = 3;
const AXIS_MAX = 4.5;
const GAP = { start: 10, end: 12, period: "Nov to Dec 2025" };

const periods = [
  {
    start: 0,
    end: 3,
    low: 3.25,
    high: 3.5,
    period: "Jan to Mar 2025",
    note: "January to March 2025. The first range in this record.",
    change: "First record",
  },
  {
    start: 3,
    end: 8,
    low: 3.5,
    high: 3.75,
    period: "Apr to Aug 2025",
    note: "April to August 2025. Raised by 0.25 points.",
    change: "Raised by 0.25 points",
  },
  {
    start: 8,
    end: 10,
    low: 3.75,
    high: 4,
    period: "Sep to Oct 2025",
    note: "September to October 2025. Raised by 0.25 points.",
    change: "Raised by 0.25 points",
  },
  {
    start: 12,
    end: 17,
    low: 3.75,
    high: 4,
    period: "Jan to May 2026",
    note: "January to May 2026. Same range as the last verified record.",
    change: "Same as last verified record",
  },
  {
    start: 17,
    end: 18,
    low: 4,
    high: 4.25,
    period: "From Jun 18, 2026",
    note: "From June 18, 2026. Raised by 0.25 points.",
    change: "Raised by 0.25 points",
  },
];

const tableRows = [
  ...periods.map((item) => ({
    start: item.start,
    period: item.period,
    range: rangeLabel(item),
    change: item.change,
  })),
  {
    start: GAP.start,
    period: GAP.period,
    range: "Not verified",
    change: "No verified record",
  },
].sort((a, b) => a.start - b.start);

const yTicks = [4.5, 4, 3.5, 3];
const xTicks = [
  { label: "Jan 2025", month: 0, align: "" },
  { label: "Jul 2025", month: 6, align: "-translate-x-1/2" },
  { label: "Jan 2026", month: 12, align: "-translate-x-1/2" },
  { label: "Jun 2026", month: 18, align: "-translate-x-full" },
];

const views = [
  { value: "chart", label: "Chart" },
  { value: "table", label: "Table" },
] as const;

function rangeLabel({ low, high }: { low: number; high: number }) {
  return `${low.toFixed(2)} to ${high.toFixed(2)}%`;
}

const xPct = (month: number) => `${(month / MONTHS) * 100}%`;
const yPct = (value: number) =>
  `${((AXIS_MAX - value) / (AXIS_MAX - AXIS_MIN)) * 100}%`;

export default function HistorySection() {
  const [view, setView] = useState<"chart" | "table">("chart");
  const [active, setActive] = useState(periods.length - 1);
  const selected = periods[active];

  return (
    <section id="history" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
      <Container>
        <SectionIntro
          title={
            <>
              Eighteen months
              <br /> of one instrument.
            </>
          }
        >
          This is a target range, so it is drawn as a band and not as a single
          line. Months without a verified record stay empty.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[40px]">
          <div className="flex flex-wrap items-center justify-between gap-[12px]">
            <h3 className="text-[16px] font-semibold leading-[25px] text-[#171334]">
              Target range, Example Bank of Northland{" "}
              <span className="font-normal text-[#56637a]">Percent a year</span>
            </h3>
            <div className="flex flex-wrap items-center gap-[12px]">
              <Badge>Illustrative data</Badge>
              <SegmentedControl
                label="View as"
                options={views}
                value={view}
                onChange={setView}
              />
            </div>
          </div>

          {view === "chart" ? (
            <>
              <div className="relative ml-[52px] mt-[26px] h-[306px]">
                {yTicks.map((tick) => (
                  <div
                    key={tick}
                    aria-hidden="true"
                    className="absolute inset-x-0 border-t border-[#e9e8f1]"
                    style={{ top: yPct(tick) }}
                  >
                    <span className="absolute right-full top-0 -translate-y-1/2 pr-[12px] text-[14.5px] text-[#56637a]">
                      {tick.toFixed(2)}
                    </span>
                  </div>
                ))}

                <div
                  className="absolute inset-y-0 flex items-center justify-center bg-[repeating-linear-gradient(135deg,#ebe9f3_0px,#ebe9f3_7px,#f7f6fb_7px,#f7f6fb_14px)]"
                  style={{
                    left: xPct(GAP.start),
                    width: xPct(GAP.end - GAP.start),
                  }}
                >
                  <span className="rotate-180 rounded-[4px] bg-[#f7f6fb] px-[2px] py-[8px] text-[14.5px] font-semibold text-[#171334] [writing-mode:vertical-rl]">
                    Not verified
                  </span>
                </div>

                {periods.map((item, idx) => (
                  <button
                    key={item.period}
                    type="button"
                    aria-pressed={idx === active}
                    aria-label={`${item.period}: ${rangeLabel(item)}`}
                    onClick={() => setActive(idx)}
                    onMouseEnter={() => setActive(idx)}
                    className={clsx(
                      "absolute cursor-pointer rounded-[4px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]",
                      idx === active ? "bg-[#171334]" : "bg-[#6f5bff]",
                    )}
                    style={{
                      left: xPct(item.start),
                      width: `calc(${xPct(item.end - item.start)} - 3px)`,
                      top: yPct(item.high),
                      height: `${((item.high - item.low) / (AXIS_MAX - AXIS_MIN)) * 100}%`,
                    }}
                  />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="relative ml-[52px] mt-[12px] h-[24px] text-[12px] text-[#56637a] sm:text-[14.5px]"
              >
                {xTicks.map((tick) => (
                  <span
                    key={tick.label}
                    className={clsx(
                      "absolute whitespace-nowrap",
                      tick.align,
                      tick.month === 6 && "hidden sm:inline",
                    )}
                    style={{ left: xPct(tick.month) }}
                  >
                    {tick.label}
                  </span>
                ))}
              </div>
              <p
                aria-live="polite"
                className="mt-[18px] border-t border-[#dcdaea] pt-[20px] text-[18px] leading-[28px] text-[#171334]"
              >
                <strong className="font-bold">{rangeLabel(selected)}</strong>{" "}
                {selected.note}
              </p>
            </>
          ) : (
            <div className="mt-[26px] overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[16px] leading-[24px] text-[#171334]">
                <thead>
                  <tr className="text-[14.5px] text-[#56637a]">
                    <th scope="col" className="py-[12px] pr-4 font-semibold">
                      Period
                    </th>
                    <th scope="col" className="py-[12px] pr-4 font-semibold">
                      Target range
                    </th>
                    <th scope="col" className="py-[12px] font-semibold">
                      Change
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((row) => (
                    <tr key={row.period} className="border-t border-[#dcdaea]">
                      <th scope="row" className="py-[14px] pr-4 font-semibold">
                        {row.period}
                      </th>
                      <td className="py-[14px] pr-4">{row.range}</td>
                      <td className="py-[14px]">{row.change}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <p className="mt-[14px] text-[16px] leading-[25px] text-[#56637a]">
            Past values are a record, not a forecast.
            {view === "chart" && " The vertical axis starts at 3.00%."}
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
