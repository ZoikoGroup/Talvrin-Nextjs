"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface ProvenanceStep {
  id: string;
  label: string;
  caption: string;
  icon: string;
  heading: string;
  body: string;
  rows: Array<{ label: string; value: string }>;
}

const steps: ProvenanceStep[] = [
  {
    id: "published",
    label: "Published",
    caption: "By the original source",
    icon: "/images/markets/digital-assets/icon-trail-published.svg",
    heading: "It starts with a named publisher.",
    body: "The record names who produced the figure and links to the original, so you can check it without us.",
    rows: [
      { label: "Publisher", value: "Example market data publisher" },
      { label: "Original", value: "https://source.example/eod/2026-06-30" },
      { label: "Type", value: "Primary venue data" },
      { label: "Published", value: "Jun 30, 2026, 00:02 UTC" },
    ],
  },
  {
    id: "retrieved",
    label: "Retrieved",
    caption: "Time and copy recorded",
    icon: "/images/markets/digital-assets/icon-trail-retrieved.svg",
    heading: "Retrieval timestamps stay fixed.",
    body: "When Talvrin ingests a figure, the exact retrieval time and immutable snapshot checksum are saved alongside it.",
    rows: [
      { label: "Retrieved", value: "Jun 30, 2026, 00:03:12 UTC" },
      { label: "Snapshot ID", value: "snap_20260630_exa_001" },
      { label: "Checksum", value: "sha256:9f4c...b71e" },
      { label: "Status", value: "Immutable archive stored" },
    ],
  },
  {
    id: "rights",
    label: "Rights checked",
    caption: "Before it is shown",
    icon: "/images/markets/digital-assets/icon-trail-rights.svg",
    heading: "Display and redistribution rights are verified.",
    body: "Figures only appear when licensing, attribution, and export permissions are explicitly confirmed.",
    rows: [
      { label: "License class", value: "Public reference attribution" },
      { label: "Display", value: "Allowed with publisher citation" },
      { label: "Export", value: "Allowed with source timestamp" },
      { label: "Gate check", value: "Passed prior to publication" },
    ],
  },
  {
    id: "method",
    label: "Worked out",
    caption: "With a stated method",
    icon: "/images/markets/digital-assets/icon-trail-method.svg",
    heading: "Derived figures disclose their formula.",
    body: "Any combined price or weighting names its active methodology version and the venues included.",
    rows: [
      { label: "Method", value: "Volume-weighted price, version 2" },
      { label: "Cut-off time", value: "00:00 UTC daily snapshot" },
      { label: "Venues included", value: "3 of 4 passed volume review" },
      { label: "Version change", value: "v2 excludes unverified volume" },
    ],
  },
  {
    id: "shown",
    label: "Shown",
    caption: "With its date and status",
    icon: "/images/markets/digital-assets/icon-trail-shown.svg",
    heading: "Rendered with full context and freshness status.",
    body: "Nothing displays without its observation time, quote currency, and current or corrected label.",
    rows: [
      { label: "Displayed value", value: "106.60 USD per 1 EXA" },
      { label: "Observed at", value: "Jun 30, 2026, 00:00 UTC" },
      { label: "Status badge", value: "Current (not superseded)" },
      { label: "Audit link", value: "Inspect source & method" },
    ],
  },
];

export default function SourcesSection() {
  const [activeId, setActiveId] = useState<string>("published");
  const current = steps.find((s) => s.id === activeId) ?? steps[0];

  return (
    <section id="sources" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Follow one number back to where it began.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Five steps sit between a publisher and this page. Each leaves a
            record you can open.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="relative mt-[44px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-[18%] top-[28px] hidden h-[2px] bg-[#cbc5ee] lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-[20px]">
            {steps.map((step) => {
              const isActive = step.id === activeId;
              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    aria-pressed={isActive}
                    className="group flex w-full cursor-pointer flex-col items-start gap-[16px] text-left focus:outline-none"
                  >
                    <span
                      className={`relative flex size-[56px] items-center justify-center rounded-full transition-all ${
                        isActive
                          ? "bg-[#5a43ea] shadow-[0px_0px_0px_7px_#e2ddfb]"
                          : "bg-white shadow-[inset_0px_0px_0px_2px_#cbc5ee] group-hover:shadow-[inset_0px_0px_0px_2px_#5a43ea]"
                      }`}
                    >
                      <Image
                        src={step.icon}
                        alt=""
                        width={26}
                        height={26}
                        unoptimized
                        className={
                          step.id === "published"
                            ? isActive
                              ? ""
                              : "brightness-0 opacity-75"
                            : isActive
                              ? "brightness-0 invert"
                              : ""
                        }
                      />
                    </span>

                    <span>
                      <b className="block text-[19px] font-bold leading-[1.55] text-[#171334]">
                        {step.label}
                      </b>
                      <span className="block text-[16px] leading-[24.8px] text-[#56637a]">
                        {step.caption}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>

        <Reveal
          delay={0.12}
          className="mt-[36px] grid grid-cols-1 items-start gap-10 rounded-[16px] bg-white px-6 py-[32px] sm:px-[36px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]"
        >
          <div className="flex flex-col items-start gap-[12px]">
            <h3 className="text-[26px] font-bold leading-[1.25] text-[#171334]">
              {current.heading}
            </h3>
            <p className="text-[17px] leading-[26.34px] text-[#46566d]">
              {current.body}
            </p>
            <div className="pt-[6px]">
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Synthetic record for illustration
              </span>
            </div>
          </div>

          <dl>
            {current.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 border-t border-[#e8e7f1] py-[10px] sm:flex-row sm:gap-[14px]"
              >
                <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                  {row.label}
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334] break-all sm:break-normal">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
