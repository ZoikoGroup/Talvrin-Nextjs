"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const terms = [
  {
    name: "Source",
    meaning:
      "The document or data a claim comes from. It is not a summary or a headline about it.",
    example: "a central bank’s own statement, not a news story about it.",
  },
  {
    name: "Version",
    meaning:
      "One edition of a document. A later version can replace or correct an earlier one.",
    example: "version 2 fixes a figure that was wrong in version 1.",
  },
  {
    name: "Published date",
    meaning: "The day the publisher made it public. It is not the day you found it.",
    example: "published June 17, opened by you on June 20.",
  },
  {
    name: "Coverage",
    meaning:
      "What a source includes, and what it leaves out: places, periods and units.",
    example: "prices in two cities, not in the whole country.",
  },
  {
    name: "Uncertainty",
    meaning:
      "What is not known, or not known exactly. It is stated instead of hidden.",
    example: "an early estimate that the publisher says it may revise.",
  },
];

export default function TermsSection() {
  const [active, setActive] = useState(2);
  const term = terms[active];

  return (
    <section className="bg-[#f6f5fb] py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,490fr)_minmax(0,686fr)] lg:gap-[64px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              Five words
              <br /> worth knowing.
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              They appear in almost every guide. Choose one for a plain
              explanation.
            </p>
            <div
              role="group"
              aria-label="Choose a word"
              className="mt-[24px] grid grid-cols-2 gap-[12px]"
            >
              {terms.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={clsx(
                      "min-h-[64px] cursor-pointer rounded-[12px] border px-[14px] text-left text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf] sm:px-[18px] sm:text-[18px]",
                      isActive
                        ? "border-[#5a43ea] bg-[#5a43ea] text-white"
                        : "border-[#c4c2d6] bg-white text-[#171334] hover:border-[#5a43ea]",
                    )}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
            <div
              aria-live="polite"
              className="mt-[18px] rounded-[16px] bg-white px-6 py-[28px] sm:px-[32px] lg:min-h-[214px]"
            >
              <h3 className="text-[24px] font-semibold leading-[34px] text-[#171334]">
                {term.name}
              </h3>
              <p className="mt-[4px] text-[18px] leading-[28px] text-[#46566d]">
                {term.meaning}
              </p>
              <p className="mt-[14px] text-[16px] leading-[25px] text-[#171334]">
                <strong className="font-semibold">For example:</strong>{" "}
                {term.example}
              </p>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative h-[340px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[580px]"
          >
            <Image
              src={`${IMAGE_DIR}/terms-colleagues-screens.webp`}
              alt="Two colleagues looking at code on a large monitor"
              fill
              sizes="(min-width: 1024px) 686px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
