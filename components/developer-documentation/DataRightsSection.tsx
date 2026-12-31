"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

type RightAction = {
  id: string;
  tab: string;
  heading: string;
  summary: string;
  ask: string;
  keepWith: string;
  defaultRule: string;
};

const RIGHT_ACTIONS: RightAction[] = [
  {
    id: "show",
    tab: "Show",
    heading: "Show it to a reader",
    summary: "Display permission does not automatically include export or reuse.",
    ask: "Who may view this figure, and must attribution stay next to it?",
    keepWith: "Publisher name, version and link to the source",
    defaultRule: "Not allowed until confirmed",
  },
  {
    id: "keep",
    tab: "Keep",
    heading: "Keep a copy",
    summary: "A saved copy can outlive the permission it was based on.",
    ask: "How long may it be kept, and must it be deleted later?",
    keepWith: "The version, and the day you saved it",
    defaultRule: "Not allowed until confirmed",
  },
  {
    id: "pass-on",
    tab: "Pass on",
    heading: "Share it with someone else",
    summary: "Passing data to a client, team or public page is a separate right from viewing it.",
    ask: "Does the licence allow internal sharing or external redistribution?",
    keepWith: "The exact scope of the permission and its expiry date",
    defaultRule: "Not allowed until confirmed",
  },
  {
    id: "make-new",
    tab: "Make new",
    heading: "Build something derived",
    summary: "Aggregations, scores or rewritten summaries can still depend on the source terms.",
    ask: "Are derived metrics or republished extracts permitted?",
    keepWith: "Links back to each underlying version used",
    defaultRule: "Not allowed until confirmed",
  },
  {
    id: "use-ai",
    tab: "Use with AI",
    heading: "Send it to an AI tool",
    summary: "Feeding licensed text into a model can count as copying, storage or training use.",
    ask: "May the source be processed by a third-party model or retained in logs?",
    keepWith: "Clear separation between source text and AI-assisted output",
    defaultRule: "Not allowed until confirmed",
  },
];

export default function DataRightsSection() {
  const [activeId, setActiveId] = useState<string>("keep");
  const active =
    RIGHT_ACTIONS.find((a) => a.id === activeId) ?? RIGHT_ACTIONS[1];

  return (
    <section
      id="data-rights"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[20px]">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Your code can do it.
            <br />
            Are you allowed to?
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Software makes copying easy, so the question comes up
            <br className="hidden lg:inline" /> sooner than you think. Choose what you plan to do.
          </p>
        </div>

        <div className="pt-[24px]">
          <div
            role="tablist"
            aria-label="What you plan to do"
            className="flex w-fit flex-wrap gap-[4px] rounded-[10px] bg-[#EBE9F7] p-[4px]"
          >
            {RIGHT_ACTIONS.map((item) => {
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

        <div className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-white lg:min-h-[306.53px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
          <div className="flex flex-col justify-center gap-[10px] px-[28px] py-[36px] sm:px-[46px] sm:py-[41px]">
            <h3 className="text-[24px] font-bold leading-[1.2] text-[#171334] sm:text-[27px] sm:leading-[32.39px]">
              {active.heading}
            </h3>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {active.summary}
            </p>
            <dl className="flex flex-col pt-[14px]">
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  Ask the owner
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {active.ask}
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  Keep with it
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {active.keepWith}
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  Default
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {active.defaultRule}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative h-[240px] w-full bg-[#171334] lg:h-full lg:min-h-[306.53px]">
            <Image
              src={`${IMAGE_DIR}/rights-island.webp`}
              alt="Small green island surrounded by blue sea"
              fill
              sizes="(max-width: 1024px) 100vw, 413px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <p className="text-[16px] font-normal leading-[24.8px] text-[#56637A]">
            If nobody can tell you the answer, treat it as “no” until they can.
          </p>
          <Link
            href="/trust/data-rights"
            className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
          >
            Read about Data Rights
            <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
