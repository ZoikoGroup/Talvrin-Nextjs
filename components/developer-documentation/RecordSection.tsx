"use client";

import { useState, type ReactNode } from "react";

type RecordLine = {
  id: string;
  keyName: string;
  val: string;
  comma: boolean;
  title: string;
  body: ReactNode;
  withoutIt: string;
};

const RECORD_LINES: RecordLine[] = [
  {
    id: "id",
    keyName: "id",
    val: '"example-src-001"',
    comma: true,
    title: "A stable name",
    body: "Identifies this record reliably even if the title or URL changes later.",
    withoutIt: "links break or point to the wrong edition.",
  },
  {
    id: "publisher",
    keyName: "publisher",
    val: '"Example Statistics Office"',
    comma: true,
    title: "Who published it",
    body: "Records the organization responsible for issuing the source.",
    withoutIt: "you cannot judge authority or trace corrections.",
  },
  {
    id: "version",
    keyName: "version",
    val: "2",
    comma: true,
    title: "Which edition",
    body: "Distinguishes the current release from earlier revisions under the same title.",
    withoutIt: "revised numbers silently overwrite old ones.",
  },
  {
    id: "published",
    keyName: "published",
    val: '"2026-06-22"',
    comma: true,
    title: "When it came out",
    body: "The date the publisher released this version, separate from the period it covers.",
    withoutIt: "you mistake when it was written for when it applied.",
  },
  {
    id: "covers",
    keyName: "covers",
    val: '"2025-05 to 2026-04"',
    comma: true,
    title: "What period it describes",
    body: "The measurement window the figure is actually about.",
    withoutIt: "comparisons mix mismatched time frames.",
  },
  {
    id: "jurisdiction",
    keyName: "jurisdiction",
    val: "null",
    comma: true,
    title: "Unknown, and says so",
    body: (
      <>
        The source does not state a place. Empty means
        <br className="hidden lg:inline" /> “not stated”. It does not mean “everywhere”.
      </>
    ),
    withoutIt: "someone fills the gap with a guess.",
  },
  {
    id: "value",
    keyName: "value",
    val: "2.1",
    comma: true,
    title: "The reported figure",
    body: "Stored alongside its unit and dates so it never travels stripped of context.",
    withoutIt: "a bare number loses its meaning as soon as it is copied.",
  },
  {
    id: "unit",
    keyName: "unit",
    val: '"percent"',
    comma: true,
    title: "How it is measured",
    body: "Makes it clear whether the figure is a percentage, count, currency or ratio.",
    withoutIt: "two numbers get compared as if they matched.",
  },
  {
    id: "rights",
    keyName: "rights",
    val: '"view-only"',
    comma: false,
    title: "What you may do with it",
    body: "Keeps display, storage and redistribution rules attached to the data itself.",
    withoutIt: "software copies content it has no permission to share.",
  },
];

export default function RecordSection() {
  const [activeId, setActiveId] = useState<string>("jurisdiction");
  const active =
    RECORD_LINES.find((l) => l.id === activeId) ?? RECORD_LINES[5];

  return (
    <section
      id="record"
      className="w-full scroll-mt-20 bg-white px-5 sm:px-8 lg:px-[52px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[16px] lg:min-h-[57px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            One record, line by line.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Choose a line to see why it is there, and what goes wrong
            <br className="hidden lg:inline" /> without it.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[28px] lg:min-h-[483.34px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="overflow-hidden rounded-[16px] bg-[#0D1230]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-[24px] py-[14px]">
              <span className="text-[15px] font-normal leading-[1.4] text-[#E8E9F7]">
                A source record
              </span>
              <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                Illustrative, not a live response
              </span>
            </div>

            <div
              className="py-[14px] text-[15px] font-normal leading-[1.75]"
              style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              <div className="px-[24px] text-[#E8E9F7]">{"{"}</div>
              <div role="group" aria-label="Lines of the record">
                {RECORD_LINES.map((line) => {
                  const isActive = line.id === activeId;
                  return (
                    <button
                      key={line.id}
                      type="button"
                      onClick={() => setActiveId(line.id)}
                      aria-pressed={isActive}
                      className={`flex w-full cursor-pointer items-center py-[4px] pr-[24px] pl-[42px] text-left transition-colors ${
                        isActive ? "bg-[#3F2FC4]" : "hover:bg-white/10"
                      }`}
                    >
                      <span className="text-[#CFC6FF]">&quot;{line.keyName}&quot;</span>
                      <span className="text-[#E8E9F7]">: </span>
                      <span className="text-[#8FE3B4]">{line.val}</span>
                      {line.comma && <span className="text-[#E8E9F7]">,</span>}
                    </button>
                  );
                })}
              </div>
              <div className="px-[24px] text-[#E8E9F7]">{"}"}</div>
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-[16px] bg-[#F6F5FB] px-[32px] py-[40px] sm:px-[42px]">
            <p
              className="text-[16px] font-normal leading-[24.8px] text-[#56637A]"
              style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
            >
              {active.keyName}
            </p>
            <h3 className="pt-[6px] pb-[12px] text-[28px] font-bold leading-[33.6px] text-[#171334]">
              {active.title}
            </h3>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {active.body}
            </p>
            <p className="mt-[20px] border-t border-[#DCDAEA] pt-[18px] text-[16px] leading-[1.55] text-[#171334]">
              <strong className="font-bold">Without it:</strong> {active.withoutIt}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
