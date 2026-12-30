"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const CHANGE_TYPES = [
  {
    id: "new",
    label: "New",
    heading: "New version",
    summary: "The meaning changed, so the statement gets a new number.",
    before: "Version 1, until May 31, 2026",
    now: "Version 2, from June 1, 2026",
    reason: "A paragraph on AI summaries was added",
    olderText: "Can still be read",
  },
  {
    id: "corrected",
    label: "Corrected",
    heading: "Corrected wording",
    summary: "A factual label or citation error was fixed without altering scope.",
    before: "Listed wrong table reference (Table 2)",
    now: "Updated to cite Table 4, official revision",
    reason: "Corrected typographical mismatch with source release",
    olderText: "Preserved alongside correction note",
  },
  {
    id: "withdrawn",
    label: "Withdrawn",
    heading: "Withdrawn statement",
    summary: "An earlier statement no longer applies and is marked inactive.",
    before: "Active until regulatory guidance changed",
    now: "Withdrawn — replaced by updated notice",
    reason: "Previous draft wording superseded by legal review",
    olderText: "Archived with withdrawal date shown",
  },
];

export default function StatementHistorySection() {
  const [selectedId, setSelectedId] = useState("new");
  const current = CHANGE_TYPES.find((item) => item.id === selectedId) ?? CHANGE_TYPES[0];

  return (
    <section id="statement-history" className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            If a statement
            <br />
            changes, the old
            <br />
            one stays on record.
          </h2>
          <p className="mt-[18px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            You may have relied on last month’s wording. You should be able to find it.
          </p>

          <div
            className="mt-6 inline-flex flex-wrap gap-1 rounded-[10px] bg-[#ebe9f7] p-1"
            role="tablist"
            aria-label="Type of change"
          >
            {CHANGE_TYPES.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`min-h-[40px] rounded-[7px] px-4 text-[15px] font-semibold transition-all ${
                    active
                      ? "bg-white text-[#3f2cbf] shadow-[0_1px_2px_rgba(23,19,52,0.18)]"
                      : "text-[#3c4a60] hover:text-[#171334]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[16px] bg-[#f6f5fb] px-7 pb-7 pt-8 sm:px-[34px]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h3 className="text-[23px] font-bold leading-[1.3] text-[#171334]">
                {current.heading}
              </h3>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative
              </span>
            </div>

            <p className="mt-2 text-[17px] leading-[1.55] text-[#46566d]">{current.summary}</p>

            <dl className="mt-4 divide-y divide-[#e8e7f1] border-t border-[#e8e7f1]">
              <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                <dt className="w-[148px] shrink-0 text-[#56637a]">Before</dt>
                <dd className="flex-1 font-semibold text-[#171334]">{current.before}</dd>
              </div>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                <dt className="w-[148px] shrink-0 text-[#56637a]">Now</dt>
                <dd className="flex-1 font-semibold text-[#171334]">{current.now}</dd>
              </div>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                <dt className="w-[148px] shrink-0 text-[#56637a]">Reason</dt>
                <dd className="flex-1 font-semibold text-[#171334]">{current.reason}</dd>
              </div>
              <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                <dt className="w-[148px] shrink-0 text-[#56637a]">Older text</dt>
                <dd className="flex-1 font-semibold text-[#171334]">{current.olderText}</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/statement-versions.webp`}
              alt="Traveler standing among glacial ice formations representing lasting historical records"
              fill
              sizes="(max-width: 1024px) 100vw, 686px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
