"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const CERTAINTY_LEVELS = [
  {
    id: "well-established",
    label: "Well established",
    quote:
      "“The policy rate increased by 0.25 percentage points on December 11, per the bank’s official release and minutes.”",
    summary:
      "Multiple independent primary records confirm the figure, with complete scope and no material revisions open.",
  },
  {
    id: "supported",
    label: "Supported",
    quote: "“Prices rose 3.1% in the year to December, according to the statistics office.”",
    summary: "One original source shows it, and nothing we found contradicts it.",
  },
  {
    id: "disputed",
    label: "Disputed",
    quote:
      "“Renewal rent growth varies between +2.4% and +4.9% depending on whether informal leases are included.”",
    summary:
      "Credible sources disagree or apply different definitions. Both readings are shown side by side rather than averaged away.",
  },
  {
    id: "not-known",
    label: "Not known",
    quote:
      "“No official monthly rent breakdown has been published for rural municipalities after August 2025.”",
    summary:
      "Primary evidence stops short of the question being asked. The gap is stated explicitly instead of filled in.",
  },
];

const METHODOLOGY_COLUMNS = [
  {
    title: "Assumptions",
    body: "What had to be taken as true for the result to hold.",
  },
  {
    title: "Exclusions",
    body: "What was left out, and why.",
  },
  {
    title: "Evidence quality",
    body: "How close each source is to the original.",
  },
  {
    title: "Method version",
    body: "Which rules were used, so changes can be traced.",
  },
];

export default function UncertaintySection() {
  const [selectedId, setSelectedId] = useState("supported");
  const current =
    CERTAINTY_LEVELS.find((item) => item.id === selectedId) ?? CERTAINTY_LEVELS[1];

  return (
    <section
      id="uncertainty"
      className="relative overflow-hidden bg-[#171334] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/uncertainty-mountains.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#171334]/75"
      />

      <Container className="relative z-10 max-w-[1140px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Say how sure you are, in
            <br />
            words people understand.
          </h2>
          <p className="mt-4 max-w-[640px] text-[18px] leading-[1.55] text-[#c4c8e2] sm:text-[19px]">
            A score like “92% confident” sounds exact and explains nothing. These four labels say
            what the evidence can carry.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
            role="tablist"
            aria-label="Evidence certainty scale"
          >
            {CERTAINTY_LEVELS.map((level) => {
              const active = level.id === current.id;
              return (
                <button
                  key={level.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(level.id)}
                  className={`flex min-h-[60px] items-center rounded-[10px] px-5 py-4 text-left text-[17px] leading-[1.3] transition-all ${
                    active
                      ? "bg-white font-bold text-[#171334] shadow-[0_8px_24px_rgba(12,18,40,0.3)]"
                      : "border border-white/25 bg-[#171334]/55 font-semibold text-white hover:border-white/50 hover:bg-[#171334]/80"
                  }`}
                >
                  {level.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-8 min-h-[140px]">
          <p className="text-[26px] font-bold leading-[1.2] tracking-[-0.3px] text-white sm:text-[30px] lg:text-[32px]">
            {current.quote}
          </p>
          <p className="mt-3 max-w-[700px] text-[17px] leading-[1.55] text-[#c4c8e2]">
            {current.summary}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/20 pt-7 sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[16px] font-bold leading-[1.3] text-white">{col.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#c4c8e2]">{col.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
