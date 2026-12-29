"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface ViewingDateState {
  id: "jun-12" | "jun-15" | "jun-26";
  label: string;
  chipLabel: string;
  chipClass: string;
  explanation: string;
}

const viewingStates: ViewingDateState[] = [
  {
    id: "jun-12",
    label: "Fri, Jun 12",
    chipLabel: "Current",
    chipClass: "bg-[#ddf5e5] text-[#13602f]",
    explanation:
      "This is the latest expected fixing. The next one is due on Monday, June 15.",
  },
  {
    id: "jun-15",
    label: "Mon, Jun 15",
    chipLabel: "Update due",
    chipClass: "bg-[#fff0d2] text-[#7a4b00]",
    explanation:
      "A new fixing is expected on Monday, June 15 at 12:15 UTC. Check whether it has landed before quoting Friday's rate.",
  },
  {
    id: "jun-26",
    label: "Fri, Jun 26",
    chipLabel: "Stale",
    chipClass: "bg-[#fff0d2] text-[#7a4b00]",
    explanation:
      "Past its expected update by two weeks. The last valid observation (Jun 12, 12:15 UTC) remains labeled rather than refreshed silently.",
  },
];

const changelogEntries = [
  {
    timestamp: "Jun 9, 14:00 UTC",
    value: "1.2530",
    strikethrough: true,
    note: "First published.",
    ringColor: "border-[#97a1b5]",
  },
  {
    timestamp: "Jun 10, 09:30 UTC",
    value: "1.2480",
    strikethrough: false,
    note: "Corrected by the publisher, version 2.",
    ringColor: "border-[#c88a1e]",
  },
  {
    timestamp: "Jun 10, 09:35 UTC",
    value: "−0.0050",
    strikethrough: false,
    note: "Difference recorded. Both versions kept.",
    ringColor: "border-[#5a43ea]",
  },
];

export default function TimestampSection() {
  const [selectedDate, setSelectedDate] =
    useState<ViewingDateState["id"]>("jun-12");

  const activeState =
    viewingStates.find((s) => s.id === selectedDate) ?? viewingStates[0];

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            A rate is only as good as its timestamp.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Old numbers can look current. The date, the time zone and the age of
            a rate stay next to it, and so does anything it replaced.
          </p>
        </Reveal>

        <div className="mt-[44px] grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          <Reveal className="flex flex-col overflow-hidden rounded-[16px] border border-[#e1e0ec] bg-white">
            <div className="relative h-[250px] w-full bg-[#171334]">
              <Image
                src="/images/markets/currencies-fx/timestamp-clock-laptop.webp"
                alt="Desk workspace with digital clock showing 11:38 beside coffee"
                fill
                sizes="(min-width: 1024px) 580px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between px-[28px] pb-[28px] pt-[24px]">
              <div>
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  Is this rate still current?
                </h3>
                <p className="mt-[4px] pb-[10px] text-[14.5px] leading-[1.5] text-[#56637a]">
                  Last fixing: Jun 12, 2026, 12:15 UTC. Pretend you are looking
                  on:
                </p>

                <div
                  role="tablist"
                  aria-label="Viewing date"
                  className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                >
                  {viewingStates.map((item) => {
                    const isActive = item.id === selectedDate;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedDate(item.id)}
                        className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                          isActive
                            ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                            : "text-[#3c4a60] hover:text-[#171334]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-[14px] flex min-h-[92px] flex-col items-start gap-[8px]">
                <span
                  className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${activeState.chipClass}`}
                >
                  {activeState.chipLabel}
                </span>
                <p className="text-[16px] leading-[24.8px] text-[#171334]">
                  {activeState.explanation}
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="flex flex-col justify-between rounded-[16px] border border-[#e1e0ec] bg-white px-[30px] pb-[30px] pt-[26px]"
          >
            <div>
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                What changed, and when
              </h3>
              <p className="mt-[4px] text-[14.5px] leading-[1.5] text-[#56637a]">
                EUR/USD fixing for Jun 9, 2026 (illustrative)
              </p>

              <ol className="mt-[14px] flex flex-col">
                {changelogEntries.map((entry) => (
                  <li
                    key={entry.timestamp}
                    className="flex items-start gap-[20px] py-[12px]"
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-[4px] size-[18px] shrink-0 rounded-full border-4 ${entry.ringColor}`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        {entry.timestamp}
                      </p>
                      <p
                        className={`text-[27px] font-bold leading-[1.25] text-[#171334] ${
                          entry.strikethrough ? "line-through" : ""
                        }`}
                      >
                        {entry.value}
                      </p>
                      <p className="text-[16px] leading-[24.8px] text-[#171334]">
                        {entry.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-[14px] rounded-[12px] bg-[#fff6e3] px-[18px] py-[14px]">
              <p className="text-[16px] leading-[24.8px] text-[#171334]">
                <strong className="font-bold">Why it matters:</strong> a view
                saved on June 9 used the first value. It should be reviewed, not
                silently updated.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
