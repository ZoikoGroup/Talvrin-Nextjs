"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type ConceptItem = {
  id: string;
  label: string;
  description: ReactNode;
  example: string;
  pointsTo: string;
};

const CONCEPTS: ConceptItem[] = [
  {
    id: "source",
    label: "Source",
    description: (
      <>
        The original document, table or notice, and the body that published
        <br className="hidden lg:inline" /> it.
      </>
    ),
    example: "A table from a statistics office",
    pointsTo: "Nothing. It is the starting point",
  },
  {
    id: "version",
    label: "Version",
    description:
      "One dated edition of a source, preserved so later revisions do not erase what you read.",
    example: "Release 2 published on 22 June 2026",
    pointsTo: "The source record it belongs to",
  },
  {
    id: "evidence",
    label: "Evidence",
    description:
      "A specific passage, figure or table row extracted from a version with its unit and dates attached.",
    example: "Row 4 reporting 2.1 percent for 2025-05 to 2026-04",
    pointsTo: "The exact version where it appeared",
  },
  {
    id: "claim",
    label: "Claim",
    description:
      "A statement linked to one or more pieces of evidence — and labelled when anything conflicts or is missing.",
    example: "“The figure moved up in period 2.”",
    pointsTo: "The evidence items supporting or disputing it",
  },
  {
    id: "research-view",
    label: "Research view",
    description:
      "A written conclusion carrying the question, claims, assumptions and open gaps alongside each other.",
    example: "Draft view, version 1 with two open questions",
    pointsTo: "The claims and evidence behind the reading",
  },
];

export default function ConceptsSection() {
  const [activeId, setActiveId] = useState<string>("source");
  const active = CONCEPTS.find((c) => c.id === activeId) ?? CONCEPTS[0];

  return (
    <section
      id="concepts"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0B0520] px-5 py-[76px] sm:px-8 lg:px-[52px] lg:pt-[107.2px] lg:pb-[108px]"
    >
      <Image
        src={`${IMAGE_DIR}/concepts-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 5, 32, 0.86) 30%, rgba(10, 5, 32, 0.3) 100%), linear-gradient(0deg, rgba(10, 5, 32, 0.75) 0%, rgba(10, 5, 32, 0) 60%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[17px]">
        <h2 className="max-w-[640px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
          Five objects do
          <br />
          most of the work.
        </h2>
        <p className="max-w-[560px] text-[19px] font-normal leading-[29.44px] text-white">
          Read them from left to right. Each one points back to the one
          <br className="hidden sm:inline" /> before it, so you can always walk from an opinion to the page it
          <br className="hidden sm:inline" /> came from.
        </p>

        <div
          role="group"
          aria-label="Objects"
          className="flex flex-col gap-3 pt-[27px] lg:flex-row lg:items-center lg:gap-0"
        >
          {CONCEPTS.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                className="flex flex-1 items-center"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isActive}
                  className={`flex h-[82px] w-full cursor-pointer items-center justify-center rounded-[12px] border px-4 text-center text-[18px] font-bold leading-[1.25] transition-colors ${
                    isActive
                      ? "border-white bg-white text-[#171334]"
                      : "border-white/55 bg-[rgba(10,8,34,0.72)] text-white hover:border-white"
                  }`}
                >
                  {item.label}
                </button>
                {idx < CONCEPTS.length - 1 && (
                  <span className="hidden shrink-0 items-center px-3 lg:flex">
                    <Image
                      src={`${IMAGE_DIR}/concept-arrow.svg`}
                      alt=""
                      width={13}
                      height={9}
                      className="h-[9px] w-[13px]"
                    />
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-[28px] rounded-[16px] bg-white px-[28px] pt-[36px] pb-[30px] sm:px-[38px] sm:pt-[43px] sm:pb-[34px] lg:grid-cols-2 lg:gap-[56px]">
          <div className="flex flex-col gap-[7.45px]">
            <h3 className="text-[27px] font-bold leading-[1.3] text-[#171334]">
              {active.label}
            </h3>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {active.description}
            </p>
          </div>

          <dl className="flex flex-col">
            <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
              <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                For example
              </dt>
              <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                {active.example}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
              <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                Points back to
              </dt>
              <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                {active.pointsTo}
              </dd>
            </div>
          </dl>
        </div>

        <p className="flex flex-wrap items-center gap-[6px] pt-[3px] text-[16px] font-normal leading-[24.8px] text-white">
          <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
            Planning model
          </span>
          <span>Final names and fields have not been approved.</span>
        </p>
      </div>
    </section>
  );
}
