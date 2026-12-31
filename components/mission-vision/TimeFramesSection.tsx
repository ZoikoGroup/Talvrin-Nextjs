"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type MomentOption = {
  id: string;
  label: string;
  mission: ReactNode;
  vision: ReactNode;
};

const MOMENTS: MomentOption[] = [
  {
    id: "find",
    label: "You find a figure",
    mission: (
      <>
        Write down where a figure came from before you
        <br className="hidden lg:inline" /> use it.
      </>
    ),
    vision: (
      <>
        Every figure in a serious report leads back to its
        <br className="hidden lg:inline" /> source.
      </>
    ),
  },
  {
    id: "write",
    label: "You write it down",
    mission: "Keep your reading separate from the quote, with the date and version beside it.",
    vision: "Readers can see what is fact, what is interpretation and what is still open.",
  },
  {
    id: "change",
    label: "The source changes",
    mission: "Notice when an earlier source is revised and reread what you wrote.",
    vision: "Views stay living documents that update when the underlying evidence moves.",
  },
];

export default function TimeFramesSection() {
  const [activeId, setActiveId] = useState<string>("find");
  const active = MOMENTS.find((m) => m.id === activeId) ?? MOMENTS[0];

  return (
    <section className="w-full bg-white px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[18px]">
        <div className="grid grid-cols-1 gap-[32px] pb-[18px] lg:min-h-[318px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[56px]">
          <div className="flex flex-col gap-[18px]">
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Same idea, two time frames.
            </h2>
            <p className="max-w-[640px] pb-[8px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
              Take one everyday moment in research. The mission says what should
              <br className="hidden lg:inline" /> happen now. The vision says what we hope becomes normal.
            </p>

            <div
              role="tablist"
              aria-label="Moment in research"
              className="flex w-fit flex-wrap gap-[4px] rounded-[10px] bg-[#EBE9F7] p-[4px]"
            >
              {MOMENTS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`cursor-pointer rounded-[7px] px-[16px] py-[8px] text-[15px] font-semibold leading-[1.55] transition-all ${
                      isActive
                        ? "bg-white text-[#3F2CBF] shadow-[0px_1px_4px_0px_rgba(23,19,52,0.18)]"
                        : "bg-transparent text-[#3C4A60] hover:text-[#171334]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[300px]">
            <Image
              src={`${IMAGE_DIR}/timeframes-blanket.webp`}
              alt="Laptop, open book and coffee on a checked blanket"
              fill
              sizes="(max-width: 1024px) 100vw, 493px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#DCDAEA] md:grid-cols-2">
          <div className="flex flex-col gap-[15px] bg-[#F6F5FB] px-[28px] py-[30px] sm:px-[34px]">
            <div>
              <span className="inline-flex items-center rounded-[7px] bg-[#E7E2FF] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3F2CBF]">
                Mission: today
              </span>
            </div>
            <p className="text-[22px] font-semibold leading-[1.38] text-[#171334] sm:text-[24px] sm:leading-[33.11px]">
              {active.mission}
            </p>
          </div>

          <div className="flex flex-col gap-[15px] bg-[#171334] px-[28px] py-[30px] sm:px-[34px]">
            <div>
              <span className="inline-flex items-center rounded-[7px] bg-[#DDF5E5] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#13602F]">
                Vision: one day
              </span>
            </div>
            <p className="text-[22px] font-semibold leading-[1.38] text-white sm:text-[24px] sm:leading-[33.11px]">
              {active.vision}
            </p>
          </div>
        </div>

        <p className="text-[16px] font-normal leading-[24.8px] text-[#56637A]">
          An example of the idea. It does not show a product feature.
        </p>
      </div>
    </section>
  );
}
