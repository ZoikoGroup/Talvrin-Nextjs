"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, DetailList, h2Class, IMAGE_DIR } from "./shared";

const tools = [
  {
    name: "Target range",
    summary: "The band the bank wants an overnight market rate to stay inside.",
    details: [
      { label: "Shown as", value: "A range, such as 4.00 to 4.25%" },
      { label: "Unit", value: "Percent a year" },
      { label: "Set by", value: "Policy committee" },
      { label: "Defined in", value: "Operating framework, page 6" },
    ],
  },
  {
    name: "Deposit rate",
    summary: "The interest the bank pays on money that other banks leave with it.",
    details: [
      { label: "Shown as", value: "A single rate, such as 2.50%" },
      { label: "Unit", value: "Percent a year" },
      { label: "Set by", value: "Policy committee" },
      { label: "Defined in", value: "Operating framework, page 8" },
    ],
  },
  {
    name: "Bond purchases",
    summary: "The amount of bonds the bank buys in the market over a set period.",
    details: [
      { label: "Shown as", value: "An amount, such as 15 billion" },
      { label: "Unit", value: "Local currency a month" },
      { label: "Set by", value: "Policy committee" },
      { label: "Defined in", value: "Operating framework, page 11" },
    ],
  },
  {
    name: "Reserve requirement",
    summary: "The share of deposits that banks must hold at the central bank.",
    details: [
      { label: "Shown as", value: "A share, such as 1.00%" },
      { label: "Unit", value: "Percent of deposits" },
      { label: "Set by", value: "Governing board" },
      { label: "Defined in", value: "Operating framework, page 14" },
    ],
  },
];

export default function ToolsSection() {
  const [active, setActive] = useState(0);
  const tool = tools[active];

  return (
    <section
      id="tools"
      className="relative scroll-mt-20 overflow-hidden bg-[#121114] py-16 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/tools-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,13,16,0.9)_0%,rgba(14,13,16,0.78)_47%,rgba(14,13,16,0.58)_70%,rgba(14,13,16,0.36)_100%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,626px)] lg:gap-[38px]">
          <Reveal>
            <h2 className={`${h2Class} text-white`}>
              “The interest rate” is usually several tools.
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#d5d8ec]">
              Banks carry a kit, and each tool does a different job. We keep the
              official name of each one instead of calling them all “the rate”.
            </p>
            <div
              role="group"
              aria-label="Choose a policy tool"
              className="mt-[26px] grid grid-cols-1 gap-[12px] sm:grid-cols-2"
            >
              {tools.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={clsx(
                      "min-h-[64px] cursor-pointer rounded-[12px] border px-[18px] text-left text-[18px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      isActive
                        ? "border-white bg-white text-[#171334]"
                        : "border-white/50 bg-[#0a1030]/80 text-white hover:bg-[#1a2150]",
                    )}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              aria-live="polite"
              className="rounded-[16px] bg-white px-6 py-[30px] sm:px-[34px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[25px] font-semibold leading-[1.3] text-[#171334]">
                  {tool.name}
                </h3>
                <Badge>Illustrative</Badge>
              </div>
              <p className="mb-[18px] mt-[8px] text-[17px] leading-[26px] text-[#46566d]">
                {tool.summary}
              </p>
              <DetailList items={tool.details} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
