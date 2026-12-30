"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface DailyFixingRow {
  day: number;
  dateLabel: string;
  rate: string | null;
  status: "published" | "corrected" | "holiday" | "weekend";
  note: string;
  bottomPx?: number;
  leftPercent?: number;
}

const fixingSchedule: DailyFixingRow[] = [
  {
    day: 1,
    dateLabel: "Jun 1",
    rate: "1.2400",
    status: "published",
    note: "As first published on June 1 at 14:00 UTC.",
    bottomPx: 99.5,
    leftPercent: 4.17,
  },
  {
    day: 2,
    dateLabel: "Jun 2",
    rate: "1.2420",
    status: "published",
    note: "As first published on June 2 at 14:00 UTC.",
    bottomPx: 129.09,
    leftPercent: 12.5,
  },
  {
    day: 3,
    dateLabel: "Jun 3",
    rate: "1.2455",
    status: "published",
    note: "As first published on June 3 at 14:00 UTC.",
    bottomPx: 180.89,
    leftPercent: 20.83,
  },
  {
    day: 4,
    dateLabel: "Jun 4",
    rate: null,
    status: "holiday",
    note: "Market holiday. Left blank rather than carried forward.",
  },
  {
    day: 5,
    dateLabel: "Jun 5",
    rate: "1.2440",
    status: "published",
    note: "As first published on June 5 at 14:00 UTC.",
    bottomPx: 158.68,
    leftPercent: 37.5,
  },
  {
    day: 6,
    dateLabel: "Jun 6",
    rate: null,
    status: "weekend",
    note: "Weekend — no fixing published.",
  },
  {
    day: 7,
    dateLabel: "Jun 7",
    rate: null,
    status: "weekend",
    note: "Weekend — no fixing published.",
  },
  {
    day: 8,
    dateLabel: "Jun 8",
    rate: "1.2460",
    status: "published",
    note: "As first published on June 8 at 14:00 UTC.",
    bottomPx: 188.29,
    leftPercent: 62.5,
  },
  {
    day: 9,
    dateLabel: "Jun 9",
    rate: "1.2480",
    status: "corrected",
    note: "Corrected on June 10. First published as 1.2530.",
    bottomPx: 217.89,
    leftPercent: 70.83,
  },
  {
    day: 10,
    dateLabel: "Jun 10",
    rate: "1.2470",
    status: "published",
    note: "As first published on June 10 at 14:00 UTC.",
    bottomPx: 203.09,
    leftPercent: 79.17,
  },
  {
    day: 11,
    dateLabel: "Jun 11",
    rate: "1.2485",
    status: "published",
    note: "As first published on June 11 at 14:00 UTC.",
    bottomPx: 225.29,
    leftPercent: 87.5,
  },
  {
    day: 12,
    dateLabel: "Jun 12",
    rate: "1.2495",
    status: "published",
    note: "As first published on June 12 at 14:00 UTC.",
    bottomPx: 240.09,
    leftPercent: 95.83,
  },
];

const yAxisTicks = [
  { label: "1.2550", bottomPx: 330 },
  { label: "1.2500", bottomPx: 256 },
  { label: "1.2450", bottomPx: 182 },
  { label: "1.2400", bottomPx: 108 },
  { label: "1.2350", bottomPx: 34 },
];

const hatchedStyle = {
  backgroundImage:
    "repeating-linear-gradient(135deg, #ecebf4 0px, #ecebf4 6px, #f8f7fc 6px, #f8f7fc 12px)",
};

export default function HistorySection() {
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart");
  const [selectedDay, setSelectedDay] = useState<number>(9);

  const selectedEntry =
    fixingSchedule.find((item) => item.day === selectedDay) ??
    fixingSchedule[8];

  return (
    <section id="history" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            See the gaps and the corrections, not just the line.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Closed days stay empty. Corrected values keep the original beside
            them. Nothing is filled in to make a smoother chart.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-[44px]">
          <div className="rounded-[16px] border border-[#e1e0ec] bg-white px-6 py-[26px] sm:px-[32px]">
            <div className="flex flex-wrap items-center justify-between gap-[14px]">
              <div>
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  EUR/USD daily fixing
                </h3>
                <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                  U.S. dollars per 1 euro, 12:15 UTC, June 2026
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-[14px]">
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative data
                </span>

                <div
                  role="tablist"
                  aria-label="View mode"
                  className="inline-flex gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "chart"}
                    onClick={() => setViewMode("chart")}
                    className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                      viewMode === "chart"
                        ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                        : "text-[#3c4a60] hover:text-[#171334]"
                    }`}
                  >
                    Chart
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "table"}
                    onClick={() => setViewMode("table")}
                    className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                      viewMode === "table"
                        ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                        : "text-[#3c4a60] hover:text-[#171334]"
                    }`}
                  >
                    Table
                  </button>
                </div>
              </div>
            </div>

            {viewMode === "chart" ? (
              <div className="mt-[24px] overflow-x-auto pb-2">
                <div className="relative h-[330px] min-w-[680px] pl-[66px] pr-[8px]">
                  <div
                    className="relative h-full w-full"
                    role="img"
                    aria-label="EUR/USD daily fixing chart, June 1 to 12, 2026"
                  >
                    {/* Holiday gap column (June 4) */}
                    <div
                      className="absolute bottom-[34px] left-[25%] right-[66.67%] top-0 flex items-end justify-center pb-[10px]"
                      style={hatchedStyle}
                    >
                      <span className="-rotate-90 origin-center whitespace-nowrap text-[14.5px] leading-[1.5] text-[#46566d] translate-y-[-14px]">
                        Holiday
                      </span>
                    </div>

                    {/* Weekend gap column (June 6-7) */}
                    <div
                      className="absolute bottom-[34px] left-[41.67%] right-[41.67%] top-0 flex items-end justify-center pb-[10px]"
                      style={hatchedStyle}
                    >
                      <span className="-rotate-90 origin-center whitespace-nowrap text-[14.5px] leading-[1.5] text-[#46566d] translate-y-[-18px]">
                        Weekend
                      </span>
                    </div>

                    {/* Horizontal gridlines + Y-axis labels */}
                    {yAxisTicks.map((tick) => (
                      <div
                        key={tick.label}
                        className="pointer-events-none absolute left-0 right-0 h-px border-t border-[#dfddec]"
                        style={{ bottom: `${tick.bottomPx}px` }}
                      >
                        <span className="absolute -left-[60px] -top-[11px] text-[14.5px] leading-[1.5] text-[#56637a]">
                          {tick.label}
                        </span>
                      </div>
                    ))}

                    {/* Plotting area for Figma SVG paths */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-[34px] top-0">
                      <div className="absolute bottom-1/4 left-[4.17%] right-[4.17%] top-[27.5%]">
                        <Image
                          src="/images/markets/currencies-fx/chart-fixing-lines.svg"
                          alt=""
                          fill
                          unoptimized
                          className="object-fill"
                        />
                      </div>
                      <div className="absolute bottom-[65%] left-[70.83%] top-[10%] w-[2px] -translate-x-1/2">
                        <Image
                          src="/images/markets/currencies-fx/chart-correction-connector.svg"
                          alt=""
                          width={2}
                          height={74}
                          unoptimized
                          className="h-full w-[2px]"
                        />
                      </div>
                    </div>

                    {/* Original value marker for June 9 (1.2530) */}
                    <span
                      title="June 9 initial value: 1.2530 (superseded)"
                      className="absolute bottom-[292.89px] left-[70.83%] size-[15px] -translate-x-1/2 rounded-full border-[3px] border-[#b97a12] bg-white"
                    />

                    {/* Data points + X-axis day numbers */}
                    {fixingSchedule
                      .filter((d) => d.rate !== null && d.bottomPx !== undefined)
                      .map((point) => {
                        const isSelected = point.day === selectedDay;
                        return (
                          <button
                            key={point.day}
                            type="button"
                            onClick={() => setSelectedDay(point.day)}
                            aria-label={`June ${point.day}, ${point.rate}. ${point.note}`}
                            style={{ left: `${point.leftPercent}%` }}
                            className="group absolute bottom-0 top-0 w-[34px] -translate-x-1/2 cursor-pointer focus-visible:outline-none"
                          >
                            <span
                              style={{ bottom: `${point.bottomPx}px` }}
                              className={`absolute left-1/2 size-[17px] -translate-x-1/2 rounded-full border-[3px] border-[#5a43ea] transition-transform group-hover:scale-115 ${
                                isSelected ? "bg-[#5a43ea]" : "bg-white"
                              }`}
                            />
                            <span
                              className={`absolute bottom-0 left-1/2 -translate-x-1/2 text-[14.5px] leading-[1.5] text-[#171334] ${
                                isSelected ? "font-bold" : "font-normal"
                              }`}
                            >
                              {point.day}
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-[24px] overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[#dfddec]">
                      <th className="px-[12px] py-[10px] text-[14px] font-semibold text-[#56637a]">
                        Date
                      </th>
                      <th className="px-[12px] py-[10px] text-[14px] font-semibold text-[#56637a]">
                        EUR/USD rate
                      </th>
                      <th className="px-[12px] py-[10px] text-[14px] font-semibold text-[#56637a]">
                        Status
                      </th>
                      <th className="px-[12px] py-[10px] text-[14px] font-semibold text-[#56637a]">
                        Note
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {fixingSchedule.map((row) => (
                      <tr
                        key={row.day}
                        onClick={() => setSelectedDay(row.day)}
                        className={`cursor-pointer border-b border-[#e5e4ea] transition-colors hover:bg-[#f6f5fb] ${
                          row.day === selectedDay ? "bg-[#f3f1ff]" : ""
                        }`}
                      >
                        <th className="px-[12px] py-[10px] text-[15px] font-semibold text-[#171334]">
                          {row.dateLabel}
                        </th>
                        <td className="px-[12px] py-[10px] text-[15px] font-semibold text-[#171334]">
                          {row.rate ?? "—"}
                        </td>
                        <td className="px-[12px] py-[10px]">
                          {row.status === "corrected" && (
                            <span className="inline-flex rounded-[6px] bg-[#fff0d2] px-[9px] py-[2px] text-[13px] font-semibold text-[#7a4b00]">
                              Corrected
                            </span>
                          )}
                          {row.status === "published" && (
                            <span className="inline-flex rounded-[6px] bg-[#e7e2ff] px-[9px] py-[2px] text-[13px] font-semibold text-[#3f2cbf]">
                              Published
                            </span>
                          )}
                          {(row.status === "holiday" ||
                            row.status === "weekend") && (
                            <span className="inline-flex rounded-[6px] bg-[#ebe9f7] px-[9px] py-[2px] text-[13px] font-semibold text-[#56637a]">
                              {row.status === "holiday" ? "Holiday" : "Weekend"}
                            </span>
                          )}
                        </td>
                        <td className="px-[12px] py-[10px] text-[14.5px] text-[#46566d]">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-[22px] flex flex-col justify-between gap-4 rounded-[12px] bg-[#f3f1ff] px-[20px] py-[16px] lg:flex-row lg:items-center">
              <div>
                <p className="text-[19px] font-bold leading-[1.55] text-[#171334]">
                  {selectedEntry.dateLabel.replace("Jun", "June")}:{" "}
                  {selectedEntry.rate ?? "No observation"}
                </p>
                <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                  {selectedEntry.note}
                </p>
              </div>
              <p className="max-w-[560px] text-[16px] leading-[24.8px] text-[#171334]">
                <strong className="font-bold">In words:</strong> from June 1 to
                June 12 the fixing rose from 1.2400 to 1.2495, up 0.0095 dollars
                per euro, or 0.77%.
              </p>
            </div>

            <p className="mt-[18px] text-[14.5px] leading-[1.5] text-[#56637a]">
              The vertical axis starts at 1.2350, not zero, so small moves look
              larger.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
