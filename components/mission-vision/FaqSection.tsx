"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const FAQS: { q: string; a: ReactNode }[] = [
  {
    q: "What is Talvrin’s mission?",
    a: (
      <>
        To help people and organizations find, examine, check and follow public-market
        <br className="hidden lg:inline" /> evidence, so their research is better supported. The exact wording is still awaiting
        <br className="hidden lg:inline" /> approval.
      </>
    ),
  },
  {
    q: "What is its vision?",
    a: "A future in which serious market research remains traceable to its sources, interpreted in context and revisited as evidence evolves. It is a hope with no delivery date.",
  },
  {
    q: "Why is it being built?",
    a: "Because facts in market research easily drift from where they started — quoted repeatedly, revised after publication, or read without context.",
  },
  {
    q: "Who is it for?",
    a: "People researching for themselves, analysts and research teams, investment professionals, and institutions that need work another department can inspect and question.",
  },
  {
    q: "Does the mission promise investment results?",
    a: "No. Talvrin is designed for research only. Purpose describes how we try to work — it never guarantees outcomes or recommends buying or selling.",
  },
  {
    q: "Does a global ambition mean global coverage?",
    a: "No. What is available depends on the market, source, jurisdiction, usage rights and what has been released. We state real coverage rather than assuming it.",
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
            Our purpose, in short answers
          </h2>

          <div className="flex flex-col border-b border-[#D5D3E4]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="border-t border-[#D5D3E4]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mv-faq-${idx}`}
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
                      id={`mv-faq-${idx}`}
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

        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[553.42px]">
          <Image
            src={`${IMAGE_DIR}/faq-coffee.webp`}
            alt="Cup of coffee and a phone on a wooden table in a quiet cafe"
            fill
            sizes="(max-width: 1024px) 100vw, 395px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
