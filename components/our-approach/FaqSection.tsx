"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Does Talvrin give sources a score?",
    a: (
      <>
        No. We describe how a source relates to a question in words, such as supports,
        <br className="hidden lg:inline" /> updates or conflicts with. A score would hide the reason.
      </>
    ),
  },
  {
    q: "Can AI decide what is true?",
    a: "No. Where AI is available, it helps locate, sort, compare and summarize text. People stay responsible for checking the underlying source and making the call.",
  },
  {
    q: "What happens when sources conflict?",
    a: "Both sources stay visible side by side alongside their dates, versions and scope. Disagreements are described plainly instead of flattened into one summary.",
  },
  {
    q: "Is monitoring live?",
    a: "Monitoring tracks recorded revisions and availability changes over time. Availability and update cadence vary by source and market coverage.",
  },
  {
    q: "Is every market covered?",
    a: "No. Coverage is described as what exists today rather than what is planned. Gaps and unknown jurisdictions are marked openly.",
  },
  {
    q: "Is this investment advice?",
    a: "No. Talvrin is built for research only. Nothing on this page or in our research workflows is a recommendation to buy, sell or hold any instrument.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-start lg:gap-[56px]">
        <div className="flex flex-col gap-[26px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Questions about how we work
          </h2>

          <div className="flex flex-col border-b border-[#D5D3E4]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-t border-[#D5D3E4]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`ap-faq-${idx}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-[18.85px] text-left"
                  >
                    <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                      {item.q}
                    </span>
                    <Image
                      src={`${IMAGE_DIR}/${isOpen ? "faq-minus.svg" : "faq-plus.svg"}`}
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px] shrink-0"
                    />
                  </button>
                  {isOpen && (
                    <p
                      id={`ap-faq-${idx}`}
                      className="max-w-[700px] pr-[40px] pb-[22px] text-[17px] font-normal leading-[26.34px] text-[#46566D]"
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[527.08px]">
          <Image
            src={`${IMAGE_DIR}/faq-sofa.webp`}
            alt="Person working on a laptop on a sofa beside a table with books"
            fill
            sizes="(max-width: 1024px) 100vw, 395px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
