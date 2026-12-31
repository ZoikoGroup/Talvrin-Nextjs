"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

type SourceField = {
  id: string;
  label: string;
  value: string;
  why: ReactNode;
};

const SOURCE_FIELDS: SourceField[] = [
  {
    id: "publisher",
    label: "Publisher",
    value: "Example Policy Office",
    why: "Tells you who is responsible for the statement. An office name matters, but it never proves accuracy on its own.",
  },
  {
    id: "title",
    label: "Title",
    value: "Policy note A",
    why: "The exact label used to find the document again later without confusing it with a summary or commentary.",
  },
  {
    id: "location",
    label: "Where to look",
    value: "Section 2, paragraph 1",
    why: "Points straight to the passage behind a statement so anyone can verify it instead of reading the whole file.",
  },
  {
    id: "published",
    label: "Published",
    value: "Day 1",
    why: "The date the text was released. It may differ from the period the content actually describes.",
  },
  {
    id: "applies-to",
    label: "Applies to",
    value: "Period 1",
    why: (
      <>
        The time the content is about. This is often
        <br className="hidden lg:inline" /> confused with the publication date.
      </>
    ),
  },
  {
    id: "version",
    label: "Version",
    value: "1",
    why: "Shows which edition you read. A revised edition can change the meaning without changing the title.",
  },
  {
    id: "jurisdiction",
    label: "Jurisdiction",
    value: "Not stated",
    why: "Says where the text applies. If it is not stated, leave it unknown rather than guessing.",
  },
  {
    id: "rights",
    label: "Rights",
    value: "May be read, not republished",
    why: "Reading, exporting and republishing are separate permissions. Keep the terms attached to the record.",
  },
];

export default function SourceVerificationSection() {
  const [activeId, setActiveId] = useState<string>("applies-to");
  const active =
    SOURCE_FIELDS.find((f) => f.id === activeId) ?? SOURCE_FIELDS[4];

  return (
    <section
      id="source-verification"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[40px]">
        <div className="grid grid-cols-1 gap-[32px] lg:min-h-[260px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[56px]">
          <div className="flex flex-col gap-[18px]">
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Look closely at the source.
            </h2>
            <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
              Eight details tell you what you are holding. An official source is not always a
              <br className="hidden lg:inline" /> correct one, so the details matter more than the name.
            </p>
          </div>
          <div className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#F2F2F2] sm:h-[260px]">
            <Image
              src={`${IMAGE_DIR}/source-camera.webp`}
              alt="Classic silver and black camera"
              fill
              sizes="(max-width: 1024px) 100vw, 493px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-white lg:min-h-[498.59px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col px-[16px] pt-[26px] pb-[30px] sm:px-[26px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px] px-[14px] pb-[14px]">
              <h3 className="text-[22px] font-bold leading-[1.3] text-[#171334]">
                Policy note A
              </h3>
              <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                Fictional source
              </span>
            </div>

            {SOURCE_FIELDS.map((field) => {
              const isActive = field.id === activeId;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => setActiveId(field.id)}
                  aria-pressed={isActive}
                  className={`flex w-full cursor-pointer flex-col gap-0.5 border-t border-[#ECEBF4] px-[14px] py-[11px] text-left transition-colors sm:flex-row sm:gap-[16px] ${
                    isActive
                      ? "bg-[#EFECFF] shadow-[inset_4px_0_0_0_#6F5BFF]"
                      : "bg-white hover:bg-[#F6F5FB]"
                  }`}
                >
                  <span className="w-[170px] shrink-0 text-[16px] font-normal leading-[24.8px] text-[#56637A]">
                    {field.label}
                  </span>
                  <span className="flex-1 text-[16px] font-bold leading-[1.55] text-[#171334]">
                    {field.value}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-center bg-[#171334] px-[32px] py-[48px] sm:px-[44px] lg:min-h-[498.59px]">
            <p className="text-[16px] font-normal leading-[24.8px] text-[#D5D2EE]">
              Why it matters
            </p>
            <h3 className="pt-[8px] pb-[12px] text-[28px] font-bold leading-[33.6px] text-white">
              {active.label}
            </h3>
            <p className="text-[19px] font-normal leading-[29.44px] text-white">
              {active.why}
            </p>
            <p className="pt-[28px]">
              <Link
                href="/solutions/source-verification"
                className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-white transition-opacity hover:opacity-80"
              >
                See Source Verification
                <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
