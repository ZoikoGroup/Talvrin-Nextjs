"use client";

import { useState } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type RelationshipOption = {
  id: string;
  label: string;
  summary: string;
  question: string;
  source: string;
};

const RELATIONSHIPS: RelationshipOption[] = [
  {
    id: "supports",
    label: "Supports",
    summary: "It points in the same direction as the claim, without proving it alone.",
    question: "Did the scope change?",
    source: "An annex repeats the higher threshold introduced for period 2.",
  },
  {
    id: "conflicts",
    label: "Conflicts with",
    summary: "It says something different. Keep both, and find out why.",
    question: "Did the scope change?",
    source: "A press summary says the rule always covered every firm.",
  },
  {
    id: "updates",
    label: "Updates",
    summary: "It replaces or revises an earlier statement from a stated date forward.",
    question: "Did the scope change?",
    source: "Clarification B sets out a broader threshold starting in period 2.",
  },
  {
    id: "adds-context",
    label: "Adds context",
    summary: "It supplies background or definitions that help you read the record accurately.",
    question: "Did the scope change?",
    source: "A footnote explains how headcount is counted at year end.",
  },
  {
    id: "not-settled",
    label: "Not settled",
    summary: "The record is incomplete or ambiguous. Keep the question open instead of forcing a label.",
    question: "Did the scope change?",
    source: "No source yet says how firms between period 1 and period 2 are treated.",
  },
];

export default function RelationshipsSection() {
  const [activeId, setActiveId] = useState<string>("conflicts");
  const active =
    RELATIONSHIPS.find((r) => r.id === activeId) ?? RELATIONSHIPS[1];

  return (
    <section
      id="relationships"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[100px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="relative h-[360px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[600px]">
          <Image
            src={`${IMAGE_DIR}/relationships-canal.webp`}
            alt="Canal at dusk with colorful houses facing each other across the water"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Two sources can disagree
            <br />
            and both be useful.
          </h2>
          <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            We describe how a source relates to your question in words. There is no
            <br className="hidden lg:inline" /> score, and a disagreement stays visible.
          </p>

          <div
            role="group"
            aria-label="Relationship"
            className="grid grid-cols-1 gap-[12px] pt-[6px] sm:grid-cols-2"
          >
            {RELATIONSHIPS.map((opt) => {
              const isActive = opt.id === activeId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveId(opt.id)}
                  aria-pressed={isActive}
                  className={`flex h-[64px] cursor-pointer items-center rounded-[12px] border px-[18px] text-left text-[18px] font-bold leading-[1.55] transition-colors ${
                    isActive
                      ? "border-[#5A43EA] bg-[#5A43EA] text-white"
                      : "border-[#C9C4E6] bg-white text-[#171334] hover:border-[#5A43EA]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-[6px] rounded-[16px] bg-white px-[28px] py-[28px] sm:px-[32px]">
            <p className="pb-[10px] text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {active.summary}
            </p>
            <p className="border-t border-[#E5E4EA] pt-[16px] text-[16px] leading-[24.8px] text-[#171334]">
              <strong className="font-bold">The question:</strong> {active.question}
            </p>
            <p className="text-[16px] leading-[24.8px] text-[#171334]">
              <strong className="font-bold">The source:</strong> {active.source}
            </p>
            <div className="pt-[8px]">
              <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                Fictional
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
