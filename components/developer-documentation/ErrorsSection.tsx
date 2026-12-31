"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type ErrorCase = {
  id: string;
  label: string;
  summary: ReactNode;
  shouldDo: ReactNode;
  shouldNot: string;
};

const ERROR_CASES: ErrorCase[] = [
  {
    id: "not-found",
    label: "It does not exist",
    summary: "The record identifier or version does not match anything published.",
    shouldDo: "Check the id and version, then show a clear “not found” state.",
    shouldNot: "Quietly substitute a different record or show zero.",
  },
  {
    id: "forbidden",
    label: "You may not see it",
    summary: "The record exists, but permissions or licensing do not allow access.",
    shouldDo: "Explain that access is restricted without leaking its contents.",
    shouldNot: "Retry in a tight loop or display cached copies without rights.",
  },
  {
    id: "withdrawn",
    label: "It was withdrawn",
    summary: "The publisher removed or retracted the earlier edition.",
    shouldDo: "Mark the item as withdrawn and keep the note next to any view citing it.",
    shouldNot: "Delete your history or keep displaying it as current.",
  },
  {
    id: "not-answering",
    label: "The source is not answering",
    summary: (
      <>
        The publisher’s site is down. We do not know if
        <br className="hidden lg:inline" /> anything has changed.
      </>
    ),
    shouldDo: (
      <>
        Show the last known version with the date it was
        <br className="hidden lg:inline" /> checked.
      </>
    ),
    shouldNot: "Call it “unchanged” or “up to date”.",
  },
  {
    id: "stale",
    label: "It may be out of date",
    summary: "The check date is older than your workflow expects.",
    shouldDo: "Display the age plainly so readers know when it was last verified.",
    shouldNot: "Present old data in the same style as freshly verified records.",
  },
  {
    id: "unclear",
    label: "The question was not clear",
    summary: "The request is missing required details or has conflicting dates.",
    shouldDo: "Stop and report exactly which field needs fixing before asking again.",
    shouldNot: "Guess a default period or silently widen the search.",
  },
];

export default function ErrorsSection() {
  const [activeId, setActiveId] = useState<string>("not-answering");
  const active =
    ERROR_CASES.find((e) => e.id === activeId) ?? ERROR_CASES[3];

  return (
    <section className="w-full bg-white px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Plan for the answer
            <br />
            you did not want.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Six things can go wrong, and each needs a different
            <br className="hidden lg:inline" /> reaction. Error codes will be added when there is a
            <br className="hidden lg:inline" /> service that sends them.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[32px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start">
          <div
            role="group"
            aria-label="What happened"
            className="flex flex-col gap-[8px]"
          >
            {ERROR_CASES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-pressed={isActive}
                  className={`flex w-full cursor-pointer items-center rounded-[12px] px-[18px] py-[19.5px] text-left text-[16px] font-bold leading-[1.4] transition-colors ${
                    isActive
                      ? "bg-[#5A43EA] text-white"
                      : "bg-white text-[#171334] hover:bg-[#F6F5FB]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#F6F5FB] sm:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:min-h-[355.89px]">
            <div className="flex flex-col justify-center gap-[4px] px-[28px] py-[36px] sm:px-[42px]">
              <h3 className="text-[24px] font-bold leading-[1.2] text-[#171334] sm:text-[27px] sm:leading-[32.39px]">
                {active.label}
              </h3>
              <p className="pt-[5.45px] text-[18px] font-normal leading-[27.89px] text-[#46566D]">
                {active.summary}
              </p>

              <h4 className="pt-[20px] text-[17px] font-bold leading-[1.55] text-[#171334]">
                Your software should
              </h4>
              <p className="text-[17px] font-normal leading-[26.34px] text-[#171334]">
                {active.shouldDo}
              </p>

              <h4 className="pt-[14px] text-[17px] font-bold leading-[1.55] text-[#171334]">
                It should not
              </h4>
              <p className="text-[17px] font-normal leading-[26.34px] text-[#171334]">
                {active.shouldNot}
              </p>
            </div>

            <div className="relative h-[220px] w-full bg-[#171334] sm:h-full sm:min-h-[355.89px]">
              <Image
                src={`${IMAGE_DIR}/error-forest.webp`}
                alt="Pine forest disappearing into fog"
                fill
                sizes="(max-width: 640px) 100vw, 293px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
