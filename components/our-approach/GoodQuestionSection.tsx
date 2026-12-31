"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type QuestionPart = {
  id: string;
  label: string;
  heading: string;
  explanation: ReactNode;
};

const QUESTION_PARTS: QuestionPart[] = [
  {
    id: "scope",
    label: "Did the scope",
    heading: "What exactly",
    explanation: (
      <>
        <span className="lg:whitespace-nowrap">
          Scope means who and what the note applies to. A question about “the note”
        </span>
        <br className="hidden lg:inline" /> would be too wide.
      </>
    ),
  },
  {
    id: "source",
    label: "of policy note A",
    heading: "Which source",
    explanation:
      "Naming the exact note stops you from blending statements published by different offices or versions.",
  },
  {
    id: "change",
    label: "change",
    heading: "What kind of movement",
    explanation:
      "Asking whether it changed keeps the question open to either answer instead of assuming one.",
  },
  {
    id: "period",
    label: "between period 1 and period 2?",
    heading: "Over which window",
    explanation:
      "Fixing the start and end periods makes it clear when the comparison stops and avoids drifting dates.",
  },
];

export default function GoodQuestionSection() {
  const [activeId, setActiveId] = useState<string>("scope");
  const active =
    QUESTION_PARTS.find((p) => p.id === activeId) ?? QUESTION_PARTS[0];

  return (
    <section className="w-full px-5 sm:px-8 lg:px-[52px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[44px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            A good question names its limits.
          </h2>
          <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Choose a highlighted part to see why it is there.
          </p>

          {/* Stacked paper card matching Figma offset */}
          <div className="relative mb-[12px]">
            <div
              aria-hidden="true"
              className="absolute top-[12px] -right-[12px] -bottom-[12px] left-[12px] rounded-[6px] bg-[#E4E0F6]"
            />
            <div className="relative flex flex-col gap-[20px] rounded-[6px] bg-white px-[28px] pt-[40px] pb-[36px] shadow-[0px_26px_60px_0px_rgba(23,19,52,0.14),0px_2px_0px_0px_rgba(227,224,242,1)] sm:px-[48px] sm:pt-[44px] sm:pb-[46px]">
              <div>
                <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                  Made-up example
                </span>
              </div>

              <div className="flex flex-wrap gap-x-[8px] gap-y-[6px]">
                {QUESTION_PARTS.map((part) => {
                  const isActive = part.id === activeId;
                  return (
                    <button
                      key={part.id}
                      type="button"
                      onClick={() => setActiveId(part.id)}
                      aria-pressed={isActive}
                      className={`inline-flex cursor-pointer items-center rounded-[6px] px-[6px] py-[2px] text-left text-[22px] font-semibold leading-[1.5] transition-colors sm:text-[27px] ${
                        isActive
                          ? "bg-[#5A43EA] text-white"
                          : "bg-[#EFECFF] text-[#3F2CBF] hover:bg-[#E4E0F6]"
                      }`}
                    >
                      {part.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-[3px] border-t border-[#E5E4EA] pt-[20px]">
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  {active.heading}
                </h3>
                <p className="text-[17px] font-normal leading-[26.34px] text-[#46566D]">
                  {active.explanation}
                </p>
              </div>
            </div>
          </div>

          <p className="pt-[16px] text-[17px] leading-[26.34px] text-[#171334]">
            <strong className="font-bold">Assumption, kept separate:</strong>{" "}
            the period the note applies to is what matters most. We may
            <br className="hidden sm:inline" /> be wrong about that.
          </p>
        </div>

        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[580px]">
          <Image
            src={`${IMAGE_DIR}/good-question-chair.webp`}
            alt="Leather armchair with a cushion and a cup of coffee"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
