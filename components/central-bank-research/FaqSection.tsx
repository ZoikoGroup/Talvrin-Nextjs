"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class, IMAGE_DIR } from "./shared";

const faqs = [
  {
    question: "What is central-bank research on Talvrin?",
    answer:
      "A way to read policy decisions with their source beside them: who decided, what exactly changed, when it was announced and when it takes effect.",
  },
  {
    question: "Which institutions are covered?",
    answer:
      "Coverage has not been confirmed yet. The institutions on this page are fictional and show how covered, partly covered and uncovered banks would be marked.",
  },
  {
    question: "Are the meeting dates official?",
    answer:
      "The dates on this page are illustrative. In a real entry, each date names who published it, when it was last checked and whether it is scheduled, tentative, rescheduled or canceled.",
  },
  {
    question: "Can I compare two policy rates?",
    answer:
      "Only when both measure the same thing. A target range for a market rate and a rate paid on deposits are different tools, so the gap between them means nothing.",
  },
  {
    question: "What happens if a central bank corrects a document?",
    answer:
      "The correction is recorded as a new version, with what changed and when. It is kept apart from new decisions, because a corrected document is not a new policy.",
  },
  {
    question: "Does Talvrin predict policy decisions?",
    answer:
      "No. This page explains what was decided. It does not forecast the next decision, score banks as “hawkish” or “dovish”, or suggest what to trade.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#f6f5fb] py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-[56px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              Central bank research, in plain terms
            </h2>
            <div className="mt-[26px]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                const Icon = isOpen ? Minus : Plus;
                return (
                  <div key={item.question} className="border-t border-[#d5d3e4]">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`cbr-faq-${idx}`}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex min-h-[62px] w-full cursor-pointer items-center justify-between gap-4 py-[18px] text-left text-[18px] font-semibold leading-[1.35] text-[#171334] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
                      >
                        {item.question}
                        <Icon
                          aria-hidden="true"
                          className="size-[20px] shrink-0 text-[#5a43ea]"
                        />
                      </button>
                    </h3>
                    <p
                      id={`cbr-faq-${idx}`}
                      hidden={!isOpen}
                      className="max-w-[660px] pb-[22px] text-[17px] leading-[26px] text-[#46566d]"
                    >
                      {item.answer}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative h-[400px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[527px]"
          >
            <Image
              src={`${IMAGE_DIR}/faq-colleagues-office.webp`}
              alt="Colleagues talking around a table in an open office"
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
