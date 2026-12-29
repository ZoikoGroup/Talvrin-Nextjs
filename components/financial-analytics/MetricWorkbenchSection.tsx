"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type MetricSeries = {
  id: string;
  group: "Income" | "Cash and debt" | "Rates and economy";
  name: string;
  unitShort: string;
  issuer: string;
  formula: string;
  unit: string;
  standard: string;
  appliesTo: string;
  maxScale: number;
  ticks: [number, number, number];
  fiscalValues: { period: string; fullPeriod: string; value: number; note: string }[];
  calendarValues: { period: string; fullPeriod: string; value: number; note: string }[];
  summaryNote: string;
};

const metrics: MetricSeries[] = [
  {
    id: "revenue",
    group: "Income",
    name: "Revenue",
    unitShort: "USD millions",
    issuer: "Example Issuer A",
    formula: "As reported, net of returns",
    unit: "USD millions",
    standard: "U.S. GAAP",
    appliesTo: "Listed companies",
    maxScale: 500,
    ticks: [0, 250, 500],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 356.2, note: "Audited filing" },
      { period: "FY22", fullPeriod: "FY2022", value: 371.9, note: "Audited filing" },
      { period: "FY23", fullPeriod: "FY2023", value: 388.4, note: "Audited filing" },
      { period: "FY24", fullPeriod: "FY2024", value: 402.7, note: "Audited filing" },
      { period: "FY25", fullPeriod: "FY2025", value: 418.5, note: "Revised from 412.0" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 356.2, note: "Dec 31 year-end matches FY" },
      { period: "CY22", fullPeriod: "CY2022", value: 371.9, note: "Dec 31 year-end matches FY" },
      { period: "CY23", fullPeriod: "CY2023", value: 388.4, note: "Dec 31 year-end matches FY" },
      { period: "CY24", fullPeriod: "CY2024", value: 402.7, note: "Dec 31 year-end matches FY" },
      { period: "CY25", fullPeriod: "CY2025", value: 418.5, note: "Revised from 412.0" },
    ],
    summaryNote: "Revised, first published as 412.0. Published Mar 12, 2026.",
  },
  {
    id: "operating-margin",
    group: "Income",
    name: "Operating margin",
    unitShort: "% of revenue",
    issuer: "Example Issuer A",
    formula: "Operating income ÷ revenue × 100",
    unit: "% of revenue",
    standard: "U.S. GAAP",
    appliesTo: "Listed companies",
    maxScale: 25,
    ticks: [0, 12.5, 25],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 16.4, note: "Audited filing" },
      { period: "FY22", fullPeriod: "FY2022", value: 17.1, note: "Audited filing" },
      { period: "FY23", fullPeriod: "FY2023", value: 17.9, note: "Audited filing" },
      { period: "FY24", fullPeriod: "FY2024", value: 18.8, note: "Audited filing" },
      { period: "FY25", fullPeriod: "FY2025", value: 19.6, note: "Recalculated after restatement" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 16.4, note: "Aligned to Dec 31 close" },
      { period: "CY22", fullPeriod: "CY2022", value: 17.1, note: "Aligned to Dec 31 close" },
      { period: "CY23", fullPeriod: "CY2023", value: 17.9, note: "Aligned to Dec 31 close" },
      { period: "CY24", fullPeriod: "CY2024", value: 18.8, note: "Aligned to Dec 31 close" },
      { period: "CY25", fullPeriod: "CY2025", value: 19.6, note: "Recalculated after restatement" },
    ],
    summaryNote: "Derived from restated FY2025 revenue (418.5). Published Mar 12, 2026.",
  },
  {
    id: "free-cash-flow",
    group: "Cash and debt",
    name: "Free cash flow",
    unitShort: "USD millions",
    issuer: "Example Issuer A",
    formula: "Operating cash flow − CapEx",
    unit: "USD millions",
    standard: "U.S. GAAP",
    appliesTo: "Listed companies",
    maxScale: 100,
    ticks: [0, 50, 100],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 52.4, note: "Audited cash flow statement" },
      { period: "FY22", fullPeriod: "FY2022", value: 58.9, note: "Audited cash flow statement" },
      { period: "FY23", fullPeriod: "FY2023", value: 64.1, note: "Audited cash flow statement" },
      { period: "FY24", fullPeriod: "FY2024", value: 71.5, note: "Audited cash flow statement" },
      { period: "FY25", fullPeriod: "FY2025", value: 76.8, note: "Audited cash flow statement" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 52.4, note: "Aligned to Dec 31 close" },
      { period: "CY22", fullPeriod: "CY2022", value: 58.9, note: "Aligned to Dec 31 close" },
      { period: "CY23", fullPeriod: "CY2023", value: 64.1, note: "Aligned to Dec 31 close" },
      { period: "CY24", fullPeriod: "CY2024", value: 71.5, note: "Aligned to Dec 31 close" },
      { period: "CY25", fullPeriod: "CY2025", value: 76.8, note: "Aligned to Dec 31 close" },
    ],
    summaryNote: "Direct line items from Statement of Cash Flows. Published Mar 12, 2026.",
  },
  {
    id: "net-debt-ebitda",
    group: "Cash and debt",
    name: "Net debt to EBITDA",
    unitShort: "Multiple (x)",
    issuer: "Example Issuer A",
    formula: "(Total debt − cash) ÷ EBITDA",
    unit: "Multiple (x)",
    standard: "U.S. GAAP",
    appliesTo: "Listed companies",
    maxScale: 4,
    ticks: [0, 2, 4],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 2.8, note: "Balance sheet + income" },
      { period: "FY22", fullPeriod: "FY2022", value: 2.5, note: "Balance sheet + income" },
      { period: "FY23", fullPeriod: "FY2023", value: 2.2, note: "Balance sheet + income" },
      { period: "FY24", fullPeriod: "FY2024", value: 1.9, note: "Balance sheet + income" },
      { period: "FY25", fullPeriod: "FY2025", value: 1.6, note: "Audited year-end debt" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 2.8, note: "Year-end snapshot" },
      { period: "CY22", fullPeriod: "CY2022", value: 2.5, note: "Year-end snapshot" },
      { period: "CY23", fullPeriod: "CY2023", value: 2.2, note: "Year-end snapshot" },
      { period: "CY24", fullPeriod: "CY2024", value: 1.9, note: "Year-end snapshot" },
      { period: "CY25", fullPeriod: "CY2025", value: 1.6, note: "Year-end snapshot" },
    ],
    summaryNote: "Lease liabilities included per filing note 14. Published Mar 12, 2026.",
  },
  {
    id: "bond-yield",
    group: "Rates and economy",
    name: "10-year bond yield",
    unitShort: "% per year, period average",
    issuer: "U.S. Treasury (benchmark)",
    formula: "Constant-maturity yield, annual avg",
    unit: "% per year",
    standard: "Official rate series",
    appliesTo: "Sovereign debt",
    maxScale: 6,
    ticks: [0, 3, 6],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 1.45, note: "Official benchmark avg" },
      { period: "FY22", fullPeriod: "FY2022", value: 2.95, note: "Official benchmark avg" },
      { period: "FY23", fullPeriod: "FY2023", value: 3.96, note: "Official benchmark avg" },
      { period: "FY24", fullPeriod: "FY2024", value: 4.21, note: "Official benchmark avg" },
      { period: "FY25", fullPeriod: "FY2025", value: 4.38, note: "Official benchmark avg" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 1.44, note: "Calendar-year average" },
      { period: "CY22", fullPeriod: "CY2022", value: 2.95, note: "Calendar-year average" },
      { period: "CY23", fullPeriod: "CY2023", value: 3.96, note: "Calendar-year average" },
      { period: "CY24", fullPeriod: "CY2024", value: 4.21, note: "Calendar-year average" },
      { period: "CY25", fullPeriod: "CY2025", value: 4.38, note: "Calendar-year average" },
    ],
    summaryNote: "Synthetic benchmark illustration. Source series checked daily.",
  },
  {
    id: "cpi",
    group: "Rates and economy",
    name: "Consumer price inflation",
    unitShort: "% change, year over year",
    issuer: "U.S. Bureau of Labor Statistics (example)",
    formula: "All-items index, 12-month % change",
    unit: "% YoY",
    standard: "Official index release",
    appliesTo: "Macro indicators",
    maxScale: 10,
    ticks: [0, 5, 10],
    fiscalValues: [
      { period: "FY21", fullPeriod: "FY2021", value: 4.7, note: "Annual average" },
      { period: "FY22", fullPeriod: "FY2022", value: 8.0, note: "Annual average" },
      { period: "FY23", fullPeriod: "FY2023", value: 4.1, note: "Annual average" },
      { period: "FY24", fullPeriod: "FY2024", value: 2.9, note: "Annual average" },
      { period: "FY25", fullPeriod: "FY2025", value: 2.6, note: "Annual average" },
    ],
    calendarValues: [
      { period: "CY21", fullPeriod: "CY2021", value: 4.7, note: "Calendar-year average" },
      { period: "CY22", fullPeriod: "CY2022", value: 8.0, note: "Calendar-year average" },
      { period: "CY23", fullPeriod: "CY2023", value: 4.1, note: "Calendar-year average" },
      { period: "CY24", fullPeriod: "CY2024", value: 2.9, note: "Calendar-year average" },
      { period: "CY25", fullPeriod: "CY2025", value: 2.6, note: "Calendar-year average" },
    ],
    summaryNote: "Not seasonally adjusted index reference. Synthetic example values.",
  },
];

const groups: MetricSeries["group"][] = [
  "Income",
  "Cash and debt",
  "Rates and economy",
];

export default function MetricWorkbenchSection() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("revenue");
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart");
  const [rangeMode, setRangeMode] = useState<"5y" | "3y">("5y");
  const [periodMode, setPeriodMode] = useState<"fiscal" | "calendar">("fiscal");

  const filteredMetrics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return metrics;
    return metrics.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.unitShort.toLowerCase().includes(q) ||
        m.group.toLowerCase().includes(q)
    );
  }, [query]);

  const activeMetric =
    metrics.find((m) => m.id === selectedId) ?? filteredMetrics[0] ?? metrics[0];

  const series = useMemo(() => {
    const base =
      periodMode === "fiscal"
        ? activeMetric.fiscalValues
        : activeMetric.calendarValues;
    return rangeMode === "3y" ? base.slice(-3) : base;
  }, [activeMetric, periodMode, rangeMode]);

  const latest = series[series.length - 1];

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Find a metric, then see exactly what it means.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Search in plain words. The definition, unit and accounting standard
            stay on screen while you work with the numbers.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            id="analysis"
            className="mt-[28px] overflow-hidden rounded-[16px] border border-[#e1e0ec] bg-white shadow-[0px_24px_60px_0px_rgba(23,19,52,0.12)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)]">
              {/* Left Sidebar */}
              <div className="border-b border-[#e5e4ea] bg-[#f6f5fb] px-[22px] pb-[32px] pt-[28px] lg:border-b-0 lg:border-r">
                <label
                  htmlFor="fa-search"
                  className="block text-[16px] font-semibold leading-[1.55] text-[#171334]"
                >
                  Search metrics
                </label>

                <div className="relative mt-[8px]">
                  <Image
                    src="/images/product/financial-analytics/icon-search.svg"
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                    className="pointer-events-none absolute left-[13px] top-[14.5px]"
                  />
                  <input
                    id="fa-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Try margin or yield"
                    className="h-[48px] w-full rounded-[9px] border border-[#b9bfd0] bg-white pl-[40px] pr-[12px] text-[16px] text-[#171334] placeholder:text-[#757575] focus:border-[#5a43ea] focus:outline-none focus:ring-2 focus:ring-[#5a43ea]/20"
                  />
                </div>

                <div className="mt-[16px] flex flex-col gap-[14px]">
                  {groups.map((groupName) => {
                    const groupItems = filteredMetrics.filter(
                      (m) => m.group === groupName
                    );
                    if (groupItems.length === 0) return null;
                    return (
                      <div key={groupName}>
                        <p className="px-[14px] pb-[4px] text-[14.5px] font-semibold leading-[1.5] text-[#56637a]">
                          {groupName}
                        </p>
                        <div className="flex flex-col gap-[2px]">
                          {groupItems.map((metric) => {
                            const isActive = metric.id === activeMetric.id;
                            return (
                              <button
                                key={metric.id}
                                type="button"
                                onClick={() => setSelectedId(metric.id)}
                                className={clsx(
                                  "flex w-full flex-col items-start rounded-[9px] px-[14px] py-[10px] text-left transition-colors",
                                  isActive
                                    ? "bg-[#5a43ea] text-white"
                                    : "text-[#171334] hover:bg-[#ebe9f7]"
                                )}
                              >
                                <span className="text-[15.5px] font-semibold leading-[20.93px]">
                                  {metric.name}
                                </span>
                                <span
                                  className={clsx(
                                    "text-[14px] leading-[1.35]",
                                    isActive ? "text-white/85" : "text-[#171334]/85"
                                  )}
                                >
                                  {metric.unitShort}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {filteredMetrics.length === 0 && (
                    <p className="px-[14px] py-4 text-[14.5px] text-[#56637a]">
                      No matching metrics. Try &ldquo;revenue&rdquo;,
                      &ldquo;margin&rdquo;, or &ldquo;yield&rdquo;.
                    </p>
                  )}
                </div>
              </div>

              {/* Right Main Workbench */}
              <div className="flex flex-col justify-between p-[28px] pt-[36px]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">
                        {activeMetric.name}
                      </h3>
                      <p className="text-[16px] leading-[24.8px] text-[#56637a]">
                        {activeMetric.issuer}
                      </p>
                    </div>
                    <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                      Illustrative example, not live data
                    </span>
                  </div>

                  {/* Definition Strip */}
                  <dl className="mt-[18px] grid grid-cols-1 gap-[20px] rounded-[12px] bg-[#f3f1ff] px-[18px] py-[16px] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
                    <div>
                      <dt className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        Formula
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                        {activeMetric.formula}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        Unit
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                        {activeMetric.unit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        Standard
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                        {activeMetric.standard}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        Applies to
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                        {activeMetric.appliesTo}
                      </dd>
                    </div>
                  </dl>

                  {/* Segmented Controls */}
                  <div className="mt-[18px] flex flex-wrap items-center gap-x-[20px] gap-y-[12px]">
                    <div
                      role="group"
                      aria-label="View"
                      className="inline-flex items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                    >
                      {(["chart", "table"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setViewMode(mode)}
                          className={clsx(
                            "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold capitalize transition-all",
                            viewMode === mode
                              ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                              : "text-[#3c4a60] hover:text-[#171334]"
                          )}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    <div
                      role="group"
                      aria-label="Date range"
                      className="inline-flex items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                    >
                      {(
                        [
                          { id: "5y", label: "5 years" },
                          { id: "3y", label: "3 years" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setRangeMode(opt.id)}
                          className={clsx(
                            "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold transition-all",
                            rangeMode === opt.id
                              ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                              : "text-[#3c4a60] hover:text-[#171334]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div
                      role="group"
                      aria-label="Period basis"
                      className="inline-flex items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                    >
                      {(
                        [
                          { id: "fiscal", label: "Fiscal year" },
                          { id: "calendar", label: "Calendar year" },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPeriodMode(opt.id)}
                          className={clsx(
                            "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold transition-all",
                            periodMode === opt.id
                              ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                              : "text-[#3c4a60] hover:text-[#171334]"
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Chart or Table */}
                  {viewMode === "chart" ? (
                    <div className="mt-[22px] pl-[44px] pr-[8px]">
                      <div className="relative h-[238px]">
                        {/* Horizontal grid lines & Y-axis labels */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-[32px] top-0">
                          <div className="absolute inset-x-0 top-0 border-t border-[#e8e7f1]">
                            <span className="absolute -left-[44px] -top-[11px] w-[36px] text-right text-[14.5px] leading-[1.5] text-[#56637a]">
                              {activeMetric.ticks[2]}
                            </span>
                          </div>
                          <div className="absolute inset-x-0 top-1/2 border-t border-[#e8e7f1]">
                            <span className="absolute -left-[44px] -top-[11px] w-[36px] text-right text-[14.5px] leading-[1.5] text-[#56637a]">
                              {activeMetric.ticks[1]}
                            </span>
                          </div>
                          <div className="absolute inset-x-0 bottom-0 border-t border-[#97a1b5]">
                            <span className="absolute -left-[44px] -top-[11px] w-[36px] text-right text-[14.5px] leading-[1.5] text-[#56637a]">
                              {activeMetric.ticks[0]}
                            </span>
                          </div>
                        </div>

                        {/* Bars */}
                        <div className="relative z-10 flex h-full items-end">
                          {series.map((point, idx) => {
                            const isLatest = idx === series.length - 1;
                            const barHeightPx = Math.max(
                              12,
                              Math.round(
                                (point.value / activeMetric.maxScale) * 206
                              )
                            );
                            return (
                              <div
                                key={point.period}
                                className="flex h-full flex-1 flex-col items-center justify-end"
                              >
                                <div className="flex flex-col items-center">
                                  <span className="pb-[6px] text-[15px] font-bold leading-[1.55] text-[#171334]">
                                    {point.value}
                                  </span>
                                  <div
                                    className={clsx(
                                      "w-[64px] max-w-[72%] rounded-t-[6px] transition-all duration-300 sm:w-[82px]",
                                      isLatest ? "bg-[#5a43ea]" : "bg-[#b9adff]"
                                    )}
                                    style={{ height: `${barHeightPx}px` }}
                                  />
                                </div>
                                <span
                                  className={clsx(
                                    "flex h-[32px] items-end pb-[2px] text-[14.5px] leading-[1.5]",
                                    isLatest
                                      ? "font-bold text-[#171334]"
                                      : "font-normal text-[#171334]"
                                  )}
                                >
                                  {point.period}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-[22px] overflow-x-auto rounded-[12px] border border-[#e5e4ea]">
                      <table className="w-full border-collapse text-left text-[15px]">
                        <thead>
                          <tr className="border-b border-[#e5e4ea] bg-[#f6f5fb] text-[14px] font-semibold text-[#56637a]">
                            <th className="px-4 py-3">Period</th>
                            <th className="px-4 py-3">Value</th>
                            <th className="px-4 py-3">Unit</th>
                            <th className="px-4 py-3">Source note</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#e8e7f1]">
                          {series.map((point) => (
                            <tr key={point.period} className="text-[#171334]">
                              <td className="px-4 py-3 font-semibold">
                                {point.fullPeriod}
                              </td>
                              <td className="px-4 py-3 font-bold">
                                {point.value}
                              </td>
                              <td className="px-4 py-3 text-[#56637a]">
                                {activeMetric.unit}
                              </td>
                              <td className="px-4 py-3 text-[#46566d]">
                                {point.note}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Bottom Summary Strip */}
                <div className="mt-[20px] flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-[#d9d5ef] px-[18px] py-[16px]">
                  <div>
                    <p className="text-[19px] font-bold leading-[1.55] text-[#171334]">
                      {latest.fullPeriod}: {latest.value}{" "}
                      <span className="text-[16px] font-normal text-[#56637a]">
                        {activeMetric.unit}
                      </span>
                    </p>
                    <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                      {activeMetric.summaryNote}
                    </p>
                  </div>
                  <Link
                    href="#evidence"
                    id="fa-inspect"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#6f5bff] px-[20px] text-[16px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
                  >
                    Inspect source
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-[18px] text-[14.5px] leading-[1.5] text-[#56637a]">
          All entities, sources and values in this preview are synthetic. It is
          for research illustration only and is not investment advice.
        </p>
      </Container>
    </section>
  );
}
