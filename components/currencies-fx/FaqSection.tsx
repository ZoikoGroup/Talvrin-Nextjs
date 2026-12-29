"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What is FX research?",
    answer:
      "FX, or foreign exchange, research looks at how one currency is valued against another and what evidence supports that view. It is different from FX dealing, which means buying or selling currency.",
  },
  {
    question: "How are rates sourced?",
    answer:
      "Rates are linked back to their original publisher, document, release timestamp, and version number. Public official publications and licensed benchmark sources are separated and labeled clearly with their permitted use.",
  },
  {
    question: "Are these live rates?",
    answer:
      "No. Talvrin provides historical reference and research context, not live streaming or executable quotes. Every observation keeps its exact date, UTC timestamp, rate type, and freshness label.",
  },
  {
    question: "What do base and quote mean?",
    answer:
      "The first currency in a pair is the base (always 1 unit). The second currency is the quote, which tells you how many units of that currency equal 1 unit of the base currency.",
  },
  {
    question: "Which currency pairs are covered?",
    answer:
      "Coverage starts with major currencies including USD, EUR, JPY, GBP, and CHF where sources and distribution rights are confirmed. Pairs whose rights or feeds are pending stay clearly marked as Not yet confirmed.",
  },
  {
    question: "Why are some dates blank?",
    answer:
      "Weekends and market holidays have no official fixing, so those days stay empty instead of being carried forward or interpolated to smooth a chart.",
  },
  {
    question: "Can I compare two currencies?",
    answer:
      "Yes, provided both series are expressed in the same quote direction and aligned on matching observation dates before computing any change.",
  },
  {
    question: "Does AI explain why a currency moved?",
    answer:
      "Any AI-assisted summary is clearly labeled, separated from underlying rate records, and never treated as evidence of causation. If a summary disagrees with the primary source, the source wins.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col gap-[26px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Currency research, answered plainly
            </h2>

            <div className="border-b border-[#dcdaea]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="border-t border-[#dcdaea]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`fx-faq-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[62px] w-full cursor-pointer items-center justify-between gap-4 py-[18px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
                    >
                      <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                        {item.question}
                      </span>
                      <Image
                        src={
                          isOpen
                            ? "/images/markets/currencies-fx/icon-faq-minus.svg"
                            : "/images/markets/currencies-fx/icon-faq-plus.svg"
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
                        id={`fx-faq-${idx}`}
                        className="max-w-[700px] pb-[22px] pr-8 text-[17px] leading-[26.34px] text-[#46566d]"
                      >
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative min-h-[420px] overflow-hidden rounded-[16px] bg-[#171334] lg:min-h-[679px]"
          >
            <Image
              src="/images/markets/currencies-fx/faq-laptop-desk.webp"
              alt="Person typing on a laptop beside coffee and flowers"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
