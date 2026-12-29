"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface DailyPoint {
  day: number;
  dateLabel: string;
  price: number | null;
  note: string;
  corrected?: boolean;
  firstPublished?: number;
}

const monthSeries: DailyPoint[] = [
  { day: 1, dateLabel: "Jun 1", price: 98.4, note: "00:00 UTC fixing." },
  { day: 2, dateLabel: "Jun 2", price: 99.1, note: "00:00 UTC fixing." },
  { day: 3, dateLabel: "Jun 3", price: 98.7, note: "00:00 UTC fixing." },
  { day: 4, dateLabel: "Jun 4", price: 99.6, note: "00:00 UTC fixing." },
  { day: 5, dateLabel: "Jun 5", price: 100.0, note: "00:00 UTC fixing." },
  { day: 6, dateLabel: "Jun 6", price: 101.2, note: "00:00 UTC fixing." },
  { day: 7, dateLabel: "Jun 7", price: 100.8, note: "00:00 UTC fixing." },
  { day: 8, dateLabel: "Jun 8", price: 99.9, note: "00:00 UTC fixing." },
  { day: 9, dateLabel: "Jun 9", price: 100.1, note: "00:00 UTC fixing." },
  { day: 10, dateLabel: "Jun 10", price: 100.6, note: "00:00 UTC fixing." },
  { day: 11, dateLabel: "Jun 11", price: 101.4, note: "00:00 UTC fixing." },
  { day: 12, dateLabel: "Jun 12", price: 102.0, note: "00:00 UTC fixing." },
  { day: 13, dateLabel: "Jun 13", price: 103.0, note: "00:00 UTC fixing." },
  { day: 14, dateLabel: "Jun 14", price: 103.6, note: "00:00 UTC fixing." },
  { day: 15, dateLabel: "Jun 15", price: 102.9, note: "00:00 UTC fixing." },
  {
    day: 16,
    dateLabel: "Jun 16",
    price: null,
    note: "Source outage — left blank rather than interpolated.",
  },
  {
    day: 17,
    dateLabel: "Jun 17",
    price: null,
    note: "Source outage — left blank rather than interpolated.",
  },
  { day: 18, dateLabel: "Jun 18", price: 104.8, note: "00:00 UTC fixing." },
  {
    day: 19,
    dateLabel: "Jun 19",
    price: 105.5,
    corrected: true,
    firstPublished: 109.5,
    note: "Corrected on June 20. First published as 109.50.",
  },
  { day: 20, dateLabel: "Jun 20", price: 105.0, note: "00:00 UTC fixing." },
  { day: 21, dateLabel: "Jun 21", price: 106.1, note: "00:00 UTC fixing." },
  { day: 22, dateLabel: "Jun 22", price: 107.0, note: "00:00 UTC fixing." },
  { day: 23, dateLabel: "Jun 23", price: 106.3, note: "00:00 UTC fixing." },
  { day: 24, dateLabel: "Jun 24", price: 105.1, note: "00:00 UTC fixing." },
  { day: 25, dateLabel: "Jun 25", price: 104.1, note: "00:00 UTC fixing." },
  { day: 26, dateLabel: "Jun 26", price: 104.8, note: "00:00 UTC fixing." },
  { day: 27, dateLabel: "Jun 27", price: 105.9, note: "00:00 UTC fixing." },
  { day: 28, dateLabel: "Jun 28", price: 106.3, note: "00:00 UTC fixing." },
  { day: 29, dateLabel: "Jun 29", price: 105.8, note: "00:00 UTC fixing." },
  { day: 30, dateLabel: "Jun 30", price: 106.6, note: "00:00 UTC fixing." },
];

const yAxisTicks = [
  { label: "110", bottomPx: 322 },
  { label: "105", bottomPx: 226 },
  { label: "100", bottomPx: 130 },
  { label: "95", bottomPx: 34 },
];

const xAxisMarks = [
  { label: "Jun 1", leftPercent: 0 },
  { label: "Jun 8", leftPercent: 22.6 },
  { label: "Jun 15", leftPercent: 46.4 },
  { label: "Jun 22", leftPercent: 70.5 },
  { label: "Jun 30", leftPercent: 95.8 },
];

const hatchedStyle = {
  backgroundImage:
    "repeating-linear-gradient(135deg, #ecebf4 0px, #ecebf4 6px, #f8f7fc 6px, #f8f7fc 12px)",
};

function yPositionPx(price: number): number {
  return 34 + ((price - 95) / 15) * (322 - 34);
}

export default function HistorySection() {
  const [period, setPeriod] = useState<"30d" | "7d">("30d");
  const [viewMode, setViewMode] = useState<"chart" | "table">("chart");
  const [selectedDay, setSelectedDay] = useState<number>(19);

  const visibleSeries =
    period === "30d" ? monthSeries : monthSeries.slice(23);

  const validPoints = visibleSeries.filter((p) => p.price !== null);
  const firstPoint = validPoints[0];
  const lastPoint = validPoints[validPoints.length - 1];
  const pctChange =
    firstPoint?.price && lastPoint?.price
      ? (((lastPoint.price - firstPoint.price) / firstPoint.price) * 100).toFixed(
          2,
        )
      : "0.00";

  const activeEntry =
    visibleSeries.find((p) => p.day === selectedDay) ??
    (period === "30d" ? monthSeries[18] : visibleSeries[visibleSeries.length - 1]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const minDay = visibleSeries[0].day;
    const maxDay = visibleSeries[visibleSeries.length - 1].day;
    const step = e.key === "ArrowLeft" ? -1 : 1;
    let nextDay = Math.min(maxDay, Math.max(minDay, activeEntry.day + step));
    const candidate = visibleSeries.find((d) => d.day === nextDay);
    if (candidate && candidate.price === null) {
      nextDay = Math.min(maxDay, Math.max(minDay, nextDay + step * 2));
    }
    setSelectedDay(nextDay);
  };

  return (
    <section id="history" className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            These markets never close, so the day has to be defined.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Every daily value here is taken at 00:00 UTC. Outages stay blank and
            corrected values keep the original beside them.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-[44px] flex flex-wrap items-end justify-between gap-6"
        >
          <div className="flex flex-wrap items-start gap-x-[48px] gap-y-4">
            <div>
              <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                First
              </span>
              <span className="text-[25px] font-bold leading-[1.25] text-[#171334]">
                {firstPoint?.price?.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                Last
              </span>
              <span className="text-[25px] font-bold leading-[1.25] text-[#171334]">
                {lastPoint?.price?.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                Change
              </span>
              <span className="text-[25px] font-bold leading-[1.25] text-[#171334]">
                {Number(pctChange) >= 0 ? `+${pctChange}%` : `${pctChange}%`}
              </span>
            </div>
            <div>
              <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                Days with data
              </span>
              <span className="text-[25px] font-bold leading-[1.25] text-[#171334]">
                {validPoints.length} of {visibleSeries.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <div
              role="tablist"
              aria-label="Period"
              className="inline-flex gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={period === "30d"}
                onClick={() => {
                  setPeriod("30d");
                  setSelectedDay(19);
                }}
                className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                  period === "30d"
                    ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                    : "text-[#3c4a60] hover:text-[#171334]"
                }`}
              >
                30 days
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={period === "7d"}
                onClick={() => {
                  setPeriod("7d");
                  setSelectedDay(27);
                }}
                className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                  period === "7d"
                    ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                    : "text-[#3c4a60] hover:text-[#171334]"
                }`}
              >
                7 days
              </button>
            </div>

            <div
              role="tablist"
              aria-label="View"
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
        </Reveal>

        {viewMode === "chart" ? (
          <div className="mt-[28px] overflow-x-auto pb-2">
            <div
              tabIndex={0}
              onKeyDown={handleKeyDown}
              aria-label="EXA daily 00:00 UTC chart"
              className="relative h-[360px] min-w-[760px] pl-[50px] focus:outline-none"
            >
              <div className="relative h-full w-full">
                {yAxisTicks.map((tick) => (
                  <div
                    key={tick.label}
                    className="pointer-events-none absolute left-0 right-0 h-px border-t border-[#e6e4f0]"
                    style={{ bottom: `${tick.bottomPx}px` }}
                  >
                    <span className="absolute -left-[42px] -top-[11px] text-[14.5px] leading-[1.5] text-[#56637a]">
                      {tick.label}
                    </span>
                  </div>
                ))}

                {period === "30d" ? (
                  <>
                    {/* Source outage hatched gap for June 16-17 */}
                    <div
                      className="absolute bottom-[34px] left-1/2 right-[43.1%] top-0 flex items-center justify-center"
                      style={hatchedStyle}
                    >
                      <span className="bg-[#f8f7fc] px-[2px] py-[8px] -rotate-90 whitespace-nowrap text-[14.5px] font-semibold leading-[1.5] text-[#46566d]">
                        Source outage
                      </span>
                    </div>

                    {/* Figma area & line curves */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-[34px] top-0">
                      <div className="absolute inset-[29.41%_0_0_0]">
                        <Image
                          src="/images/markets/digital-assets/chart-history-area.svg"
                          alt=""
                          fill
                          unoptimized
                          className="object-fill"
                        />
                      </div>
                      <div className="absolute inset-[29.41%_0_20%_0]">
                        <Image
                          src="/images/markets/digital-assets/chart-history-line.svg"
                          alt=""
                          fill
                          unoptimized
                          className="object-fill"
                        />
                      </div>
                    </div>

                    {/* First published amber marker for Jun 19 (109.50) */}
                    <span
                      title="June 19 initial value: 109.50 USD"
                      className="absolute bottom-[305px] left-[62.07%] size-[14px] -translate-x-1/2 rounded-full border-[3px] border-[#b97a12] bg-white"
                    />
                    <span className="absolute bottom-[301px] left-[63.5%] whitespace-nowrap text-[14.5px] font-semibold leading-[1.5] text-[#7a4b00]">
                      First published: 109.50
                    </span>

                    {/* Clickable vertical hover slots for all valid days */}
                    {monthSeries
                      .filter((p) => p.price !== null)
                      .map((point) => {
                        const leftPct = ((point.day - 1) / 29) * 100;
                        const isSelected = point.day === activeEntry.day;
                        const bottomPx = yPositionPx(point.price as number) - 8.5;
                        return (
                          <button
                            key={point.day}
                            type="button"
                            onClick={() => setSelectedDay(point.day)}
                            aria-label={`${point.dateLabel}: ${point.price?.toFixed(2)} USD`}
                            style={{ left: `${leftPct}%` }}
                            className="absolute bottom-[34px] top-0 w-[26px] -translate-x-1/2 cursor-pointer focus:outline-none"
                          >
                            {isSelected && (
                              <>
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#171334]"
                                />
                                <span
                                  style={{ bottom: `${bottomPx}px` }}
                                  className="absolute left-1/2 size-[17px] -translate-x-1/2 rounded-full border-4 border-[#171334] bg-white"
                                />
                              </>
                            )}
                          </button>
                        );
                      })}

                    {xAxisMarks.map((mark) => (
                      <span
                        key={mark.label}
                        style={{ left: `${mark.leftPercent}%` }}
                        className="absolute bottom-0 text-[14.5px] leading-[1.5] text-[#56637a]"
                      >
                        {mark.label}
                      </span>
                    ))}
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 1000 326"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 bottom-[34px] h-[326px] w-full overflow-visible"
                    >
                      <polyline
                        fill="none"
                        stroke="#5a43ea"
                        strokeWidth="3"
                        points={visibleSeries
                          .map((p, idx) => {
                            const x = (idx / (visibleSeries.length - 1)) * 1000;
                            const y = 326 - (yPositionPx(p.price ?? 100) - 34);
                            return `${x},${y}`;
                          })
                          .join(" ")}
                      />
                    </svg>
                    {visibleSeries.map((point, idx) => {
                      const leftPct = (idx / (visibleSeries.length - 1)) * 100;
                      const isSelected = point.day === activeEntry.day;
                      const bottomPx = yPositionPx(point.price ?? 100) - 8.5;
                      return (
                        <button
                          key={point.day}
                          type="button"
                          onClick={() => setSelectedDay(point.day)}
                          style={{ left: `${leftPct}%` }}
                          className="absolute bottom-0 top-0 w-[44px] -translate-x-1/2 cursor-pointer"
                        >
                          <span
                            style={{ bottom: `${bottomPx}px` }}
                            className={`absolute left-1/2 size-[16px] -translate-x-1/2 rounded-full border-4 border-[#171334] ${
                              isSelected ? "bg-[#5a43ea]" : "bg-white"
                            }`}
                          />
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-[14.5px] leading-[1.5] text-[#56637a]">
                            {point.dateLabel}
                          </span>
                        </button>
                      );
                    })}
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-[28px] max-h-[360px] overflow-y-auto rounded-[12px] border border-[#e1e0ec]">
            <table className="w-full border-collapse text-left">
              <thead className="sticky top-0 bg-[#f6f5fb]">
                <tr className="border-b border-[#e1e0ec]">
                  <th className="px-4 py-3 text-[14px] font-semibold text-[#56637a]">
                    Date (00:00 UTC)
                  </th>
                  <th className="px-4 py-3 text-[14px] font-semibold text-[#56637a]">
                    Price (USD)
                  </th>
                  <th className="px-4 py-3 text-[14px] font-semibold text-[#56637a]">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleSeries.map((row) => (
                  <tr
                    key={row.day}
                    onClick={() => row.price !== null && setSelectedDay(row.day)}
                    className={`border-b border-[#e5e4ea] ${
                      row.day === activeEntry.day ? "bg-[#f3f1ff]" : ""
                    }`}
                  >
                    <th className="px-4 py-2.5 text-[15px] font-semibold text-[#171334]">
                      {row.dateLabel}, 2026
                    </th>
                    <td className="px-4 py-2.5 text-[15px] font-semibold text-[#171334]">
                      {row.price !== null ? `${row.price.toFixed(2)} USD` : "—"}
                    </td>
                    <td className="px-4 py-2.5 text-[14.5px] text-[#46566d]">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-[22px] flex flex-wrap items-center justify-between gap-4 border-t border-[#dcdaea] pt-[18px]">
          <p className="text-[16px] leading-[24.8px] text-[#56637a]">
            <strong className="mr-2 text-[19px] font-bold text-[#171334]">
              {activeEntry.dateLabel.replace("Jun", "June")}:{" "}
              {activeEntry.price !== null
                ? `${activeEntry.price.toFixed(2)} USD`
                : "No observation"}
            </strong>
            {activeEntry.note}
          </p>
          <p className="text-[16px] leading-[24.8px] text-[#56637a]">
            Drag across the chart, or use the arrow keys.
          </p>
        </div>

        <div className="mt-[18px] max-w-[880px]">
          <p className="text-[16px] leading-[24.8px] text-[#56637a]">
            <span className="mr-2 inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
              Illustrative data
            </span>
            Example Asset (EXA), volume-weighted across reviewed venues. The
            vertical axis starts at 95, not zero. Assets that stop trading stay
            in the record, so history is not only the survivors.
          </p>
        </div>
      </Container>
    </section>
  );
}
