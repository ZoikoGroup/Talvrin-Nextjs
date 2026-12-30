"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./shared";

const faqs = [
  {
    question: "What is Research Updates?",
    answer:
      "A list of real changes to Talvrin’s published research: new articles, updates, corrections and notices.",
  },
  {
    question: "How is it different from the Library and the Newsroom?",
    answer:
      "The Library holds the articles themselves. The Newsroom is for news about the company. This page only shows what changed in the research, and when.",
  },
  {
    question: "What counts as an update?",
    answer:
      "Something of substance was added or revised. Fixing a typo does not count, so it gets no label and does not move the article up the list.",
  },
  {
    question: "How are corrections shown?",
    answer:
      "The old and new text appear side by side, with what changed, why, what it affects and when it was checked. The first publication date stays the same.",
  },
  {
    question: "Can I subscribe?",
    answer:
      "No. There is no newsletter or alert to sign up for. The page is open to everyone and needs no account, so you can come back whenever you like.",
  },
  {
    question: "Is this financial advice?",
    answer:
      "No. It records changes to published research. It does not tell you what to buy, sell or hold.",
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
              Research updates, answered simply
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
                        aria-controls={`ru-faq-${idx}`}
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
                      id={`ru-faq-${idx}`}
                      hidden={!isOpen}
                      className="max-w-[690px] pb-[22px] text-[17px] leading-[26px] text-[#46566d]"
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
              src={`${IMAGE_DIR}/faq-reviewing-charts.webp`}
              alt="Person reviewing printed charts beside a laptop"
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
