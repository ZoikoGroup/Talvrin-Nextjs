"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const faqs = [
  {
    question: "What is the Knowledge Base?",
    answer:
      "A set of guides that explain how to do source-linked research with Talvrin, what the words mean and what to do when something goes wrong.",
  },
  {
    question: "Does it give investment advice?",
    answer:
      "No. The guides explain how to find, check and record evidence. They do not tell you what to buy, sell or hold.",
  },
  {
    question: "Where is the API documentation?",
    answer:
      "It has its own place, under Developers. The Knowledge Base is about doing research, not about building software.",
  },
  {
    question: "What if I cannot find a guide?",
    answer:
      "Try a shorter word in the search, or pick the topic closest to your problem. If nothing fits, the Help Center is the next place to look.",
  },
  {
    question: "How are guides corrected?",
    answer:
      "The fix is added to the guide’s history with its date and what changed. “Reviewed” means somebody checked it. “Changed” means the words are different.",
  },
  {
    question: "How do I get help from a person?",
    answer:
      "Start at the Help Center. Say which page you were on, what you did, what happened and when. Leave out passwords, codes and personal financial details.",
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
              About the Knowledge Base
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
                        aria-controls={`kb-faq-${idx}`}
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
                      id={`kb-faq-${idx}`}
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
              src={`${IMAGE_DIR}/faq-presenter-whiteboard.webp`}
              alt="Person pointing at a whiteboard while holding a phone"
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
