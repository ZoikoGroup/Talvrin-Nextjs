"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

type LoopStep = {
  id: string;
  label: string;
  summary: string;
  output: string;
  remember: string;
  left: number;
  top: number;
};

const LOOP_STEPS: LoopStep[] = [
  {
    id: "ask",
    label: "Ask",
    summary: "Turn a hunch into something you can look up.",
    output: "One clear question",
    remember: "It is not a prediction",
    left: 192.5,
    top: 2.5,
  },
  {
    id: "discover",
    label: "Discover",
    summary: "Look for the official and supporting records that touch the question.",
    output: "A list of candidate sources",
    remember: "Finding a source is not trusting it",
    left: 341.05,
    top: 74.05,
  },
  {
    id: "inspect",
    label: "Inspect",
    summary: "Check who published each source, its date, version, scope and limits.",
    output: "Checked source details",
    remember: "An official label does not skip review",
    left: 377.75,
    top: 234.8,
  },
  {
    id: "understand",
    label: "Understand",
    summary: "Line sources up side by side and name where they agree, update or conflict.",
    output: "Clear source relationships",
    remember: "Disagreement stays visible",
    left: 274.94,
    top: 363.69,
  },
  {
    id: "build",
    label: "Build",
    summary: "Write down your reading alongside the sources, assumptions and open gaps.",
    output: "A versioned research view",
    remember: "A view is not a recommendation",
    left: 110.05,
    top: 363.69,
  },
  {
    id: "monitor",
    label: "Monitor",
    summary: "Watch whether sources are revised, superseded or become unavailable.",
    output: "Noted source changes",
    remember: "A change is not a signal to trade",
    left: 7.25,
    top: 234.8,
  },
  {
    id: "reassess",
    label: "Reassess",
    summary: "Reread your earlier view in light of what moved and decide whether to revise it.",
    output: "A reaffirmed or updated view",
    remember: "Reassessing does not force change",
    left: 43.94,
    top: 74.05,
  },
];

export default function ResearchModelSection() {
  const [activeId, setActiveId] = useState<string>("ask");
  const activeStep = LOOP_STEPS.find((s) => s.id === activeId) ?? LOOP_STEPS[0];

  return (
    <section
      id="research-model"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#10201C] px-5 py-[76px] sm:px-8 lg:px-[52px] lg:py-[104px]"
    >
      <Image
        src={`${IMAGE_DIR}/research-model-bg.webp`}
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
            "linear-gradient(90deg, rgba(8, 18, 18, 0.6) 0%, rgba(8, 18, 18, 0.86) 60%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col items-center justify-center gap-[48px] lg:flex-row lg:gap-[82px] lg:pl-[10px]">
        {/* Interactive 7-step ring (scales cleanly on small viewports) */}
        <div className="relative h-[320px] w-[320px] shrink-0 sm:h-[420px] sm:w-[420px] lg:h-[500px] lg:w-[500px]">
          <div className="absolute top-0 left-0 h-[500px] w-[500px] origin-top-left scale-[0.64] sm:scale-[0.84] lg:scale-100">
            <Image
              src={`${IMAGE_DIR}/ring-tracks.svg`}
              alt=""
              width={500}
              height={500}
              className="pointer-events-none h-[500px] w-[500px]"
            />
            {LOOP_STEPS.map((step) => {
              const isActive = step.id === activeId;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  aria-pressed={isActive}
                  style={{ left: `${step.left}px`, top: `${step.top}px` }}
                  className={`absolute flex h-[114px] w-[115px] cursor-pointer items-center justify-center rounded-full border-2 text-center text-[17px] font-bold leading-[1.55] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B83D] ${
                    isActive
                      ? "border-[#F5B83D] bg-[#F5B83D] text-[#2B1A00]"
                      : "border-white/75 bg-[#101C33] text-white hover:border-[#F5B83D]"
                  }`}
                >
                  {step.label}
                </button>
              );
            })}
            <p className="pointer-events-none absolute top-[227.2px] left-[150px] flex h-[44.39px] w-[200px] items-center justify-center text-center text-[16px] font-normal leading-[21.59px] text-white">
              When evidence changes, go
              <br />
              round again.
            </p>
          </div>
        </div>

        {/* Detail card column */}
        <div className="flex w-full max-w-[648px] flex-col gap-[17px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
            Research is a loop, not a line.
          </h2>
          <p className="text-[19px] font-normal leading-[29.44px] text-white">
            Choose a step to see what it is for, what comes out of it and where it stops.
          </p>

          <div className="flex flex-col gap-[6px] rounded-[16px] bg-white px-[28px] pt-[34px] pb-[28px] sm:px-[34px] sm:pt-[41px] sm:pb-[30px]">
            <h3 className="text-[27px] font-bold leading-[1.3] text-[#171334]">
              {activeStep.label}
            </h3>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              {activeStep.summary}
            </p>
            <dl className="flex flex-col pt-[14px]">
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  You end up with
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {activeStep.output}
                </dd>
              </div>
              <div className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]">
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  Remember
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {activeStep.remember}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap items-stretch gap-x-[28px] gap-y-[6px] pt-[3px]">
            <Link
              href="/research/talvrin-methodology"
              className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#CFC6FF] transition-opacity hover:opacity-80"
            >
              Read the methodology
              <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
            </Link>
            <Link
              href="/resources/getting-started"
              className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#CFC6FF] transition-opacity hover:opacity-80"
            >
              Getting Started
              <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
