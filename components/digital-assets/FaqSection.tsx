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
    question: "What does digital asset research cover?",
    answer:
      "It looks at coins, tokens, stablecoins and similar assets: what they are, how they trade and what evidence supports a claim about them. Talvrin has not yet confirmed which assets it will cover.",
  },
  {
    question: "Are the prices on this page real?",
    answer:
      "No. Every asset name, price, volume, and schedule shown on this page (such as Example Asset EXA) is synthetic and illustrative so you can see how sourcing and methodology labels behave before coverage opens.",
  },
  {
    question: "Can I buy, sell or store assets here?",
    answer:
      "No. Talvrin is a research and intelligence platform only—it is not a trading venue, exchange, custodian, wallet, broker, or investment adviser.",
  },
  {
    question: "Why do two sites show different prices?",
    answer:
      "Digital assets trade simultaneously across separate venues with different liquidity and verification standards. A combined price changes depending on which venues passed review and how they are weighted.",
  },
  {
    question: "How do I know I have the right token?",
    answer:
      "Check the underlying network and exact contract identifier rather than relying on a ticker or symbol alone, because multiple unrelated tokens can share identical names and symbols.",
  },
  {
    question: "Is a stablecoin always worth its target?",
    answer:
      "No. A currency target describes an issuer's stated goal, not an execution guarantee. Talvrin displays the actual observed traded market price alongside issuer and reserve notes.",
  },
  {
    question: "Which market cap should I use?",
    answer:
      "Always verify whether a figure uses circulating supply, total minted supply, or maximum supply—different supply definitions on the exact same price can produce very different headline market caps.",
  },
  {
    question: "What happens when research is wrong?",
    answer:
      "Revised or retracted entries receive a new dated version record and change entry while preserving visibility into what changed and why—earlier values are never silently overwritten.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col gap-[26px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Digital asset research,
              <br />
              answered plainly
            </h2>

            <div className="border-b border-[#d5d3e4]">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question} className="border-t border-[#d5d3e4]">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`da-faq-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[62px] w-full cursor-pointer items-center justify-between gap-4 py-[18px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
                    >
                      <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                        {item.question}
                      </span>
                      <Image
                        src={
                          isOpen
                            ? "/images/markets/digital-assets/icon-faq-minus.svg"
                            : "/images/markets/digital-assets/icon-faq-plus.svg"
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
                        id={`da-faq-${idx}`}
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
            className="relative min-h-[420px] overflow-hidden rounded-[16px] bg-[#171334] lg:min-h-[728px]"
          >
            <Image
              src="/images/markets/digital-assets/faq-notebook-desk.webp"
              alt="Person writing in a notebook at a desk"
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
