"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

type StatusOption = {
  id: string;
  label: string;
  cardTitle: string;
  description: ReactNode;
  status: string;
  action: string;
  decider: string;
};

const STATUS_OPTIONS: StatusOption[] = [
  {
    id: "new",
    label: "New",
    cardTitle: "A new source appeared",
    description:
      "A third document now references the same policy period. It has not yet been compared with your view.",
    status: "New",
    action: "Check its date, scope and publisher",
    decider: "You",
  },
  {
    id: "updated",
    label: "Updated",
    cardTitle: "A source was revised",
    description: (
      <>
        Clarification B has a second version. We do not yet know if the
        <br className="hidden lg:inline" /> difference matters.
      </>
    ),
    status: "Updated",
    action: "Compare the two versions",
    decider: "You",
  },
  {
    id: "unchanged",
    label: "Unchanged",
    cardTitle: "Nothing moved since last check",
    description:
      "Policy note A still matches the version recorded when you wrote the draft view.",
    status: "Unchanged",
    action: "Leave your view as it stands",
    decider: "You",
  },
  {
    id: "unavailable",
    label: "Unavailable",
    cardTitle: "A source stopped loading",
    description:
      "Clarification B could not be reached on the latest check. Do not treat silence as confirmation.",
    status: "Unavailable",
    action: "Note the gap and check again later",
    decider: "You",
  },
  {
    id: "not-assessed",
    label: "Not assessed",
    cardTitle: "Change not reviewed yet",
    description:
      "A possible edit was recorded, but nobody has read the text or judged its relevance.",
    status: "Not assessed",
    action: "Keep the earlier view flagged as open",
    decider: "You",
  },
];

export default function ReassessmentSection() {
  const [activeId, setActiveId] = useState<string>("updated");
  const active =
    STATUS_OPTIONS.find((s) => s.id === activeId) ?? STATUS_OPTIONS[1];

  return (
    <section
      id="reassessment"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0D0F14] px-5 py-[76px] sm:px-8 lg:px-[52px] lg:py-[104px]"
    >
      <Image
        src={`${IMAGE_DIR}/reassessment-bg.webp`}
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
            "linear-gradient(180deg, rgba(8, 10, 18, 0.55) 0%, rgba(8, 10, 18, 0.72) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[415.66px] lg:grid-cols-2 lg:items-center lg:gap-[56px]">
        <div className="flex flex-col gap-[17.2px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
            Something moved.
            <br />
            Does it matter?
          </h2>
          <p className="text-[19px] font-normal leading-[29.44px] text-white">
            A change in a source is a reason to look again. It is not a signal to
            <br className="hidden lg:inline" /> trade, and nothing changes your view for you.
          </p>

          <div
            role="group"
            aria-label="What happened to the source"
            className="grid grid-cols-1 gap-[12px] pt-[8.79px] sm:grid-cols-2"
          >
            {STATUS_OPTIONS.map((opt) => {
              const isActive = opt.id === activeId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setActiveId(opt.id)}
                  aria-pressed={isActive}
                  className={`flex h-[64px] cursor-pointer items-center rounded-[12px] border px-[18px] text-left text-[18px] font-bold leading-[1.55] transition-colors ${
                    isActive
                      ? "border-white bg-white text-[#171334]"
                      : "border-white/55 bg-[rgba(10,16,48,0.55)] text-white hover:border-white"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-[7.4px] rounded-[16px] bg-white px-[28px] py-[34px] sm:px-[38px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[26px] font-bold leading-[1.3] text-[#171334]">
              {active.cardTitle}
            </h3>
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[6px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Fictional
            </span>
          </div>

          <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
            {active.description}
          </p>

          <dl className="flex flex-col pt-[12.6px]">
            <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
              <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                Status
              </dt>
              <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                {active.status}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
              <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                What you might do
              </dt>
              <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                {active.action}
              </dd>
            </div>
            <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
              <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                Who decides
              </dt>
              <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                {active.decider}
              </dd>
            </div>
          </dl>

          <p className="pt-[8.6px]">
            <Link
              href="/solutions/continuous-monitoring"
              className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
            >
              Read about Continuous Monitoring
              <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
