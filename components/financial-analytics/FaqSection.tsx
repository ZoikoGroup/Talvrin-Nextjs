"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    question: "What sources support a metric?",
    answer:
      "Each value is designed to link to its original source, with the publisher, publication date, version and permitted use. Everything shown on this page is a synthetic example. Named sources will be listed once they are approved.",
  },
  {
    question: "Which markets are supported?",
    answer:
      "U.S. Treasuries and U.K. Gilts are designated for Deep Coverage, U.S. Equities as Supported, and selected Eurozone sovereign debt as Limited / Beta. Every area displays its coverage tier and known limitations beside the result.",
  },
  {
    question: "How often is data refreshed?",
    answer:
      "Refresh timing depends on the underlying market and source schedule. Typical delay and last-reviewed dates are shown alongside each covered market, and stale items are clearly labeled rather than presented as current.",
  },
  {
    question: "How are currencies converted?",
    answer:
      "Reported amounts always remain visible first. When converted for display, Talvrin shows the exchange rate, rate date, rate provider and rounding method next to the converted figure, and flags when the rate date differs from the reporting period.",
  },
  {
    question: "What does AI do here?",
    answer:
      "AI assists with discovery and plain-language explanations, which are clearly labeled and kept separate from observed values and your own assumptions. AI-assisted output is never treated as authoritative evidence.",
  },
  {
    question: "Is this investment advice?",
    answer:
      "No. Talvrin provides research and intelligence only. It does not provide investment, legal or tax advice, trade execution, stock tips, or buy, sell or hold recommendations.",
  },
  {
    question: "Can I export or share what I find?",
    answer:
      "Saved research views keep the question, scope, sources, versions and citations together so another reviewer can verify your work. Sharing and export respect workspace access and source-rights rules.",
  },
  {
    question: "Will I be told when evidence changes?",
    answer:
      "Yes. Monitors track revised values, new or replaced sources and coverage changes on your chosen schedule, showing the old value, new value, both sources and why the change matters.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
          <Reveal>
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Questions researchers ask first
            </h2>

            <div className="mt-[26px]">
              {faqs.map((faq, index) => {
                const isOpen = index === openIndex;
                return (
                  <div
                    key={faq.question}
                    className="border-t border-[#dcdaea]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={`fa-faq-${index}`}
                      className="flex min-h-[62px] w-full items-center justify-between gap-4 py-[18px] text-left"
                    >
                      <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                        {faq.question}
                      </span>
                      <Image
                        src={
                          isOpen
                            ? "/images/product/financial-analytics/icon-faq-minus.svg"
                            : "/images/product/financial-analytics/icon-faq-plus.svg"
                        }
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="shrink-0"
                      />
                    </button>

                    {isOpen && (
                      <p
                        id={`fa-faq-${index}`}
                        className="max-w-[700px] pb-[22px] pr-[40px] text-[17px] leading-[26.34px] text-[#46566d]"
                      >
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative hidden min-h-[620px] overflow-hidden rounded-[16px] bg-[#171334] lg:block lg:h-[679px]"
          >
            <Image
              src="/images/product/financial-analytics/faq-researcher-laptop.webp"
              alt="Woman working on a laptop at a bright table"
              fill
              sizes="(min-width: 1024px) 395px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
