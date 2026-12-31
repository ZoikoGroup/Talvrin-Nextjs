"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

type ChangeType = {
  id: string;
  tab: string;
  heading: string;
  chip: string;
  chipClass: string;
  summary: string;
  habit: string;
  action: string;
};

const CHANGE_TYPES: ChangeType[] = [
  {
    id: "added",
    tab: "Added",
    heading: "A new field appears",
    chip: "Usually safe",
    chipClass: "bg-[#DDF5E5] text-[#13602F]",
    summary: "Existing fields stay where they were; new information is added alongside them.",
    habit: "Ignore unknown fields instead of failing on them",
    action: "Adopt the new field when you actually need it",
  },
  {
    id: "fixed",
    tab: "Fixed",
    heading: "A mistake is fixed",
    chip: "Look closer",
    chipClass: "bg-[#FFF0D2] text-[#7A4B00]",
    summary: "The shape is the same, but a value is different from yesterday.",
    habit: "Compare versions, not only dates",
    action: "Check what relied on the old value",
  },
  {
    id: "retiring",
    tab: "Retiring",
    heading: "A field is on its way out",
    chip: "Plan ahead",
    chipClass: "bg-[#FFF0D2] text-[#7A4B00]",
    summary: "It still returns today, but a replacement will take its place later.",
    habit: "Log whenever your code reads a retiring field",
    action: "Move over before the retirement date",
  },
  {
    id: "changed",
    tab: "Changed",
    heading: "Shape or meaning changed",
    chip: "Breaking",
    chipClass: "bg-[#E7E2FF] text-[#3F2CBF]",
    summary: "A field was renamed, removed or switched to a different unit or type.",
    habit: "Pin the version you tested against",
    action: "Test in full before switching versions",
  },
];

export default function VersioningSection() {
  const [activeId, setActiveId] = useState<string>("fixed");
  const active =
    CHANGE_TYPES.find((c) => c.id === activeId) ?? CHANGE_TYPES[1];

  return (
    <section className="w-full bg-white px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[24px]">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            New model, same road.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Good software keeps running when the thing it depends
            <br className="hidden lg:inline" /> on gets better. That only works if changes come with
            <br className="hidden lg:inline" /> a warning.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] pt-[20px] md:grid-cols-2">
          <figure className="relative h-[280px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[340px]">
            <Image
              src={`${IMAGE_DIR}/car-v1.webp`}
              alt="Small vintage car parked by a worn wall"
              fill
              sizes="(max-width: 768px) 100vw, 609px"
              className="object-cover"
            />
            <figcaption className="absolute bottom-[16px] left-[16px] rounded-[8px] bg-white/95 px-[14px] py-[6px] text-[16px] font-bold leading-[1.55] text-[#171334]">
              Version 1
            </figcaption>
          </figure>

          <figure className="relative h-[280px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[340px]">
            <Image
              src={`${IMAGE_DIR}/car-v2.webp`}
              alt="Bright orange car beside a modern building"
              fill
              sizes="(max-width: 768px) 100vw, 609px"
              className="object-cover"
            />
            <figcaption className="absolute bottom-[16px] left-[16px] rounded-[8px] bg-white/95 px-[14px] py-[6px] text-[16px] font-bold leading-[1.55] text-[#171334]">
              Version 2
            </figcaption>
          </figure>
        </div>

        <div className="grid grid-cols-1 gap-[32px] pt-[12px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-[56px]">
          <div className="flex flex-col gap-[14px]">
            <h3 className="text-[22px] font-bold leading-[1.3] text-[#171334]">
              Will this change break my code?
            </h3>
            <div
              role="tablist"
              aria-label="Type of change"
              className="flex w-fit flex-wrap gap-[4px] rounded-[10px] bg-[#EBE9F7] p-[4px]"
            >
              {CHANGE_TYPES.map((item) => {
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
                        : "text-[#3C4A60] hover:text-[#171334]"
                    }`}
                  >
                    {item.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-[8px] rounded-[16px] bg-[#F6F5FB] px-[28px] py-[32px] sm:px-[36px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <h3 className="text-[23px] font-bold leading-[1.3] text-[#171334] sm:text-[25px]">
                {active.heading}
              </h3>
              <span
                className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${active.chipClass}`}
              >
                {active.chip}
              </span>
            </div>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {active.summary}
            </p>
            <dl className="flex flex-col pt-[10px]">
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  Good habit
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {active.habit}
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  What you do
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {active.action}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <p className="text-[16px] font-normal leading-[24.8px] text-[#56637A]">
            Proposed rules. Notice periods have not been set, so we do not promise any.
          </p>
          <Link
            href="/resources/release-notes"
            className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
          >
            See the Release Notes
            <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
