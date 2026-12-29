"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface EventItem {
  date: string;
  category: "Protocol" | "Policy" | "Market";
  title: string;
  status: "Confirmed" | "Under review" | "Corrected";
  statusClass: string;
  description: string;
  evidence: string;
}

const events: EventItem[] = [
  {
    date: "Jun 24",
    category: "Protocol",
    title: "Example Network A completes an upgrade",
    status: "Confirmed",
    statusClass: "bg-[#ddf5e5] text-[#13602f]",
    description:
      "The new version took effect at the planned time. This says nothing about what it means for price.",
    evidence: "Release notes and network record",
  },
  {
    date: "Jun 18",
    category: "Market",
    title: "Report about withdrawals at Example Venue C",
    status: "Under review",
    statusClass: "bg-[#fff0d2] text-[#7a4b00]",
    description:
      "One report, not yet matched to an original source. The details are held back until it is.",
    evidence: "None confirmed yet",
  },
  {
    date: "Jun 9",
    category: "Policy",
    title: "Example regulator opens a stablecoin consultation",
    status: "Confirmed",
    statusClass: "bg-[#ddf5e5] text-[#13602f]",
    description: "A consultation asks for views. It is not a final rule.",
    evidence: "Consultation paper from the regulator",
  },
  {
    date: "Jun 3",
    category: "Protocol",
    title: "Example Token supply figure changes",
    status: "Corrected",
    statusClass: "bg-[#e7e2ff] text-[#3f2cbf]",
    description:
      "The first report counted locked units twice. The original and corrected figures are both kept.",
    evidence: "Project disclosure, version 2",
  },
];

const filters: Array<"All" | "Protocol" | "Policy" | "Market"> = [
  "All",
  "Protocol",
  "Policy",
  "Market",
];

export default function EventsSection() {
  const [filter, setFilter] = useState<"All" | "Protocol" | "Policy" | "Market">(
    "All",
  );

  const visibleEvents =
    filter === "All" ? events : events.filter((e) => e.category === filter);

  return (
    <section id="events" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[64px]">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[16px] bg-[#171334] lg:min-h-[790px]">
            <Image
              src="/images/markets/digital-assets/events-notebook-writing.webp"
              alt="Analyst taking structured notes in a notebook beside reference books"
              fill
              sizes="(min-width: 1024px) 390px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-[16px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              A rumor is not an event.
            </h2>

            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              Confirmed events link to original evidence. Anything still being
              checked says so, and its details are held back.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-[10px]">
              <div
                role="tablist"
                aria-label="Type of event"
                className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
              >
                {filters.map((item) => {
                  const isActive = item === filter;
                  return (
                    <button
                      key={item}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(item)}
                      className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                        isActive
                          ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                          : "text-[#3c4a60] hover:text-[#171334]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative events
              </span>
            </div>

            <ol className="mt-[6px] border-b border-[#dcdaea]">
              {visibleEvents.map((ev) => (
                <li
                  key={ev.title}
                  className="flex flex-col gap-3 border-t border-[#dcdaea] py-[24px] sm:flex-row sm:gap-[28px]"
                >
                  <div className="w-[96px] shrink-0">
                    <p className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
                      {ev.date}
                    </p>
                    <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                      {ev.category}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col gap-[6px]">
                    <div className="flex flex-wrap items-center gap-x-[14px] gap-y-[8px]">
                      <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                        {ev.title}
                      </h3>
                      <span
                        className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${ev.statusClass}`}
                      >
                        {ev.status}
                      </span>
                    </div>

                    <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                      {ev.description}
                    </p>

                    <p className="pt-[2px] text-[14.5px] leading-[1.5] text-[#171334]">
                      <strong className="font-bold">Evidence:</strong>{" "}
                      {ev.evidence}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
