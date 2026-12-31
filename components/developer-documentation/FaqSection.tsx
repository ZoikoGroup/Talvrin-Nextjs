"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "Is there a Talvrin API?",
    a: (
      <>
        No public API has been released. This page explains the ideas behind the data, so you
        <br className="hidden lg:inline" /> can plan. It lists no addresses, because none exist for public use.
      </>
    ),
  },
  {
    q: "When will it be released?",
    a: "No release date has been set or approved. Any future release will be announced through official channels alongside verified documentation.",
  },
  {
    q: "Can I copy the example record?",
    a: "Yes. The example record and the small checking script on this page use made-up values and are only for learning and planning.",
  },
  {
    q: "Does the sample program connect to Talvrin?",
    a: "No. It runs locally on your own computer with zero network calls, zero accounts and zero API keys.",
  },
  {
    q: "Can I collect data from the Talvrin website with a script?",
    a: "No. Automated scraping is not permitted unless explicitly authorized in writing. Ask about data rights before copying or automating access.",
  },
  {
    q: "Is the data investment advice?",
    a: "No. Talvrin is designed for research only. Nothing here or in any example record is a recommendation to buy, sell or hold any security.",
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
            Developer questions, plain answers
          </h2>

          <div className="flex flex-col border-b border-[#D5D3E4]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-t border-[#D5D3E4]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`dd-faq-${idx}`}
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
                      id={`dd-faq-${idx}`}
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
            src={`${IMAGE_DIR}/faq-desk.webp`}
            alt="Laptop on a dark wooden desk seen from above"
            fill
            sizes="(max-width: 1024px) 100vw, 395px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
