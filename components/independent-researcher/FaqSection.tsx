"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const FAQS = [
  {
    q: "Who is this page for?",
    a: "Anyone who researches markets without a large team behind them, including analysts, academics, journalists and policy researchers. You do not need a financial background to use the four steps.",
  },
  {
    q: "How are sources verified?",
    a: "Claims are traced back to original institutional documents, official tables, or regulatory releases whenever possible. Secondary reports and opinion pieces are labeled separately from primary records.",
  },
  {
    q: "Why are there two dates on each source?",
    a: "Official series and filings are often revised or restated after first release. Recording both the publication date and the retrieval date shows exactly which snapshot an assertion relied upon.",
  },
  {
    q: "Which topics and markets are covered?",
    a: "Core coverage spans macroeconomics, central banks, policy and regulation, digital assets, financial analytics, and currencies and FX, with cross-market compatibility checks noted explicitly.",
  },
  {
    q: "Do I need an account?",
    a: "No account is required to read the public guides, inspect illustrative records, or browse published methodology and source literacy resources.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Questions researchers ask first
          </h2>

          <div className="mt-7 divide-y divide-[#dcdaea] border-y border-[#dcdaea]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[62px] w-full items-center justify-between gap-4 py-[18px] text-left"
                  >
                    <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                      {item.q}
                    </span>
                    <Image
                      src={`${IMAGE_DIR}/${isOpen ? "faq-minus.svg" : "faq-plus.svg"}`}
                      alt=""
                      width={20}
                      height={20}
                      className="size-[20px] shrink-0"
                    />
                  </button>
                  {isOpen && (
                    <p className="max-w-[700px] pb-[22px] pr-8 text-[17px] leading-[1.55] text-[#46566d]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-[420px] lg:h-[490px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/faq-loft.webp`}
              alt="Woman reading research materials on a leather sofa in a sunlit loft"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
