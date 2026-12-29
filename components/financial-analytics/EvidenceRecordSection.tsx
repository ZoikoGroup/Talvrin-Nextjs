"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type RecordVersion = {
  value: string;
  subtitle: string;
  chipLabel: string;
  chipTone: "green" | "amber";
  rows: { label: string; value: string }[];
};

const versions: Record<"current" | "previous", RecordVersion> = {
  current: {
    value: "418.5",
    subtitle: "USD millions, FY2025 revenue",
    chipLabel: "Revised, current",
    chipTone: "green",
    rows: [
      { label: "Title", value: "Annual Report FY2025" },
      { label: "Publisher", value: "Example Issuer A" },
      { label: "Authority class", value: "Primary, audited filing" },
      { label: "Published", value: "Mar 12, 2026" },
      { label: "Jurisdiction", value: "United States" },
      { label: "Rights", value: "Public filing, citation permitted" },
      { label: "Version", value: "2 of 2" },
      { label: "Supersession", value: "Replaces version 1 (412.0)" },
      { label: "Citation", value: "Example Issuer A, Annual Report FY2025, p. 48" },
    ],
  },
  previous: {
    value: "412.0",
    subtitle: "USD millions, FY2025 revenue",
    chipLabel: "Superseded, version 1",
    chipTone: "amber",
    rows: [
      { label: "Title", value: "Preliminary Results FY2025" },
      { label: "Publisher", value: "Example Issuer A" },
      { label: "Authority class", value: "Unaudited preliminary release" },
      { label: "Published", value: "Feb 14, 2026" },
      { label: "Jurisdiction", value: "United States" },
      { label: "Rights", value: "Public filing, citation permitted" },
      { label: "Version", value: "1 of 2" },
      { label: "Supersession", value: "Replaced by version 2 (418.5)" },
      {
        label: "Citation",
        value: "Example Issuer A, Preliminary Results FY2025, p. 12",
      },
    ],
  },
};

export default function EvidenceRecordSection() {
  const [version, setVersion] = useState<"current" | "previous">("current");
  const active = versions[version];

  return (
    <section id="evidence" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Open any number. Read where it came from.
            </h2>
            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              A summary never stands in for the source. Each value carries its
              full record, including what it replaced.
            </p>
            <div className="relative h-[300px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[358px]">
              <Image
                src="/images/product/financial-analytics/evidence-researcher-laptop.webp"
                alt="Researcher reading a printed document"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-[#e1e0ec] bg-white px-[30px] py-[26px] shadow-[0px_24px_30px_rgba(23,19,52,0.12)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  Source record
                </h3>

                <div
                  role="group"
                  aria-label="Source version"
                  className="inline-flex items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                >
                  {(
                    [
                      { id: "current", label: "Current" },
                      { id: "previous", label: "Previous" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setVersion(tab.id)}
                      className={clsx(
                        "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold transition-all",
                        version === tab.id
                          ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                          : "text-[#3c4a60] hover:text-[#171334]"
                      )}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-x-[14px] gap-y-2 pt-[2px]">
                <span className="text-[46px] font-bold leading-[1.1] text-[#171334]">
                  {active.value}
                </span>
                <span className="text-[16px] leading-[24.8px] text-[#56637a]">
                  {active.subtitle}
                </span>
                <span
                  className={clsx(
                    "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                    active.chipTone === "green"
                      ? "bg-[#ddf5e5] text-[#13602f]"
                      : "bg-[#fff0d2] text-[#7a4b00]"
                  )}
                >
                  {active.chipLabel}
                </span>
              </div>

              <dl className="flex flex-col">
                {active.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 border-t border-[#e8e7f1] py-[10px] sm:flex-row sm:items-start sm:gap-[14px]"
                  >
                    <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                      {row.label}
                    </dt>
                    <dd className="flex-1 text-[15px] font-semibold leading-[1.45] text-[#171334]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Synthetic record for illustration
                </span>
                <Link
                  href="#share"
                  className="inline-flex min-h-[44px] items-center text-[16px] font-semibold leading-[1.55] text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                >
                  See it in a research view →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
