"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, DetailList, h2Class, IMAGE_DIR } from "./shared";

const decisions = [
  {
    institution: "Example Bank of Northland",
    action: "Target range raised",
    measure: "Target range for the overnight rate",
    value: "4.00 to 4.25%",
    previous: "Previously 3.75 to 4.00%",
    details: [
      { label: "Announced", value: "Jun 17, 2026, 14:00 local time" },
      { label: "In force from", value: "Jun 18, 2026" },
      { label: "Document", value: "Policy statement, version 1" },
      { label: "Where to look", value: "Paragraph 3" },
      { label: "Corrections", value: "None found" },
    ],
    note: "It is a range, so there is no single “rate” to quote.",
  },
  {
    institution: "Example Monetary Authority of Eastmark",
    action: "Rate left unchanged",
    measure: "Rate paid on deposits",
    value: "2.50%",
    previous: "Previously 2.50%",
    details: [
      { label: "Announced", value: "Jun 17, 2026, 09:30 local time" },
      { label: "In force from", value: "No change to apply" },
      { label: "Document", value: "Decision notice, version 2" },
      { label: "Where to look", value: "Paragraph 1" },
      { label: "Corrections", value: "Version 1 gave the wrong meeting date" },
    ],
    note: "Leaving a rate where it is counts as a decision, so it has its own record.",
  },
  {
    institution: "Example Reserve Bank of Southbay",
    action: "Bond purchases reduced",
    measure: "Monthly bond purchases, local currency",
    value: "15 billion",
    previous: "Previously 20 billion",
    details: [
      { label: "Announced", value: "Jun 17, 2026, 11:00 local time" },
      { label: "In force from", value: "Jul 1, 2026" },
      { label: "Document", value: "Market notice, version 1" },
      { label: "Where to look", value: "Table 1" },
      { label: "Corrections", value: "None found" },
    ],
    note: "This is an amount of money, not an interest rate.",
  },
];

export default function DecisionsSection() {
  const [active, setActive] = useState(0);
  const decision = decisions[active];

  return (
    <section
      id="decisions"
      className="relative scroll-mt-20 overflow-hidden bg-[#0a1131] py-16 lg:py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[470px] w-full lg:w-[64%]"
      >
        <Image
          src={`${IMAGE_DIR}/decision-trader-screens.webp`}
          alt=""
          fill
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-[#0a1131]/75 lg:bg-transparent lg:bg-[linear-gradient(90deg,#0a1131_0%,rgba(10,17,49,0.85)_12%,rgba(10,17,49,0.52)_38%,rgba(10,17,49,0.18)_78%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0)_20%,rgba(10,17,49,0.58)_74%,#0a1131_100%)]" />
      </div>

      <Container className="relative">
        <Reveal>
          <h2 className={`${h2Class} text-white`}>
            Read the decision,
            <br /> not the headline.
          </h2>
          <p className="mt-[18px] max-w-[530px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            Three banks can act on the same day in three different ways. Choose
            one to see what it announced.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-[42px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[395px_minmax(0,1fr)] lg:gap-[56px]"
        >
          <div>
            <div
              role="group"
              aria-label="Choose a decision"
              className="flex flex-col gap-[8px]"
            >
              {decisions.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={item.institution}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={clsx(
                      "cursor-pointer rounded-[12px] px-[18px] py-[12px] text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      isActive
                        ? "bg-white text-[#171334]"
                        : "text-white hover:bg-white/10",
                    )}
                  >
                    <span className="block text-[18px] font-semibold leading-[24px]">
                      {item.institution}
                    </span>
                    <span className="block text-[16px] leading-[23px]">
                      {item.action}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-[22px] px-[18px] text-[14.5px] leading-[1.5] text-[#c3c8e2]">
              None of these is a live or real decision.
            </p>
          </div>

          <div
            aria-live="polite"
            className="rounded-[16px] bg-white px-6 py-[34px] sm:px-[38px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge tone="violet">{decision.action}</Badge>
              <Badge>Illustrative</Badge>
            </div>
            <p className="mt-[18px] text-[16px] leading-[24px] text-[#56637a]">
              {decision.measure}
            </p>
            <p className="text-[36px] font-bold leading-[1.15] tracking-[-0.8px] text-[#171334] sm:text-[54px]">
              {decision.value}
            </p>
            <p className="mt-[4px] text-[17px] leading-[26px] text-[#171334]">
              {decision.previous}
            </p>
            <DetailList items={decision.details} className="mt-[22px]" />
            <p className="mt-[12px] border-t border-[#e5e4ea] pt-[16px] text-[16px] leading-[25px] text-[#46566d]">
              {decision.note}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
