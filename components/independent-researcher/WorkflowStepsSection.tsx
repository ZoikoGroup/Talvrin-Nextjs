"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const WORKFLOW_STEPS = [
  {
    number: 1,
    title: "Define the question",
    subtitle: "Make it narrow enough to be answered.",
    contrast: "Not “Is housing expensive?”",
    headline: "Did average rents rise in 2025?",
    explanation:
      "It names a measure and a period, so you will know when it has been answered.",
  },
  {
    number: 2,
    title: "Locate the sources",
    subtitle: "Go to whoever produced the figure.",
    contrast: "Not “a news summary quoting an analyst”",
    headline: "Example Statistics Office — Rent Index 2025, Table 3",
    explanation:
      "Going back to the publishing body lets you inspect the exact table, release date and any footnotes before citing it.",
  },
  {
    number: 3,
    title: "Evaluate the evidence",
    subtitle: "Ask who, when, how and what is missing.",
    contrast: "Not “the number looks right”",
    headline: "Published Jan 15, 2026 — Urban rental contracts only",
    explanation:
      "Check whether definitions changed, whether revisions occurred, and whether the sample covers only cities or the whole country.",
  },
  {
    number: 4,
    title: "Document the limits",
    subtitle: "Write down what you still do not know.",
    contrast: "Not “rents rose everywhere”",
    headline: "Rural leases and informal agreements are excluded.",
    explanation:
      "Stating exclusions plainly protects your conclusion when someone reads it months later or compares it with another market.",
  },
];

export default function WorkflowStepsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0];

  return (
    <section id="workflow" className="bg-[#171334] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
              Four steps from a question to
              <br />
              an answer you can defend.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#c4c8e2] sm:text-[19px]">
              The same steps work for a one-line fact check and a long report. Choose a step to see
              it applied to one example.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-11">
          <div className="flex flex-col gap-3" role="tablist" aria-label="Research workflow steps">
            {WORKFLOW_STEPS.map((step, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex w-full items-center gap-[18px] rounded-[12px] px-[22px] py-5 text-left transition-colors duration-200 ${
                    active ? "bg-white" : "bg-transparent hover:bg-white/[0.04]"
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[16px] font-bold leading-none transition-colors ${
                      active
                        ? "bg-[#5a43ea] text-white"
                        : "border border-[#5a43ea] text-[#97a1b5]"
                    }`}
                  >
                    {step.number}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[19px] font-bold leading-[1.3] ${
                        active ? "text-[#171334]" : "text-[#c4c8e2]"
                      }`}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`mt-1 block text-[15px] leading-[1.45] ${
                        active ? "text-[#46566d]" : "text-[#97a1b5]"
                      }`}
                    >
                      {step.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <Reveal delay={0.1}>
            <div className="relative flex min-h-[430px] sm:min-h-[470px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#211c48] p-5 sm:p-6">
              <Image
                src={`${IMAGE_DIR}/workflow-example.webp`}
                alt="Researchers reviewing rental data together at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[38%] via-[#0a103070] via-[72%] to-[#0a1030cc]"
              />

              <div className="relative z-10 rounded-[14px] bg-white px-6 py-[22px] shadow-[0_14px_34px_rgba(12,18,40,0.34)]">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <p className="text-[15.5px] font-bold leading-[1.35] text-[#5a43ea]">
                    {current.contrast}
                  </p>
                  <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-2.5 text-[23px] sm:text-[26px] font-bold leading-[1.2] text-[#171334]">
                  {current.headline}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.55] text-[#46566d]">
                  {current.explanation}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
