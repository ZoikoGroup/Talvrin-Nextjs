"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const FAQS = [
  {
    q: "Does Talvrin place trades or give investment advice?",
    a: "No. Talvrin presents research and market intelligence. It does not carry out trades or make personal recommendations.",
  },
  {
    q: "What is a compliance disclosure?",
    a: "It is a plain-language statement explaining scope, source boundaries, limitations, and which governing legal notice applies.",
  },
  {
    q: "What is Talvrin’s regulatory status?",
    a: "Talvrin is a trading name and research brand used by Zoiko Markets. Any specific regulatory registrations or permissions must be verified against official legal notices rather than summary copy.",
  },
  {
    q: "If I can see data, can I share it?",
    a: "Not automatically. Viewing a figure on screen depends on the source owner’s license; export, redistribution, and commercial reuse are often restricted unless explicitly allowed.",
  },
  {
    q: "Are AI summaries authoritative?",
    a: "No. AI-assisted output helps you skim or organize information, but it is never a primary source and should always be checked against the linked document.",
  },
  {
    q: "Which terms apply to me?",
    a: "The full legal documents (Terms of Service, Privacy Notice, AI Terms, and Data & Market Information Terms) govern usage. If a summary on this page differs, the legal document counts.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Common questions, short answers
          </h2>

          <div className="mt-7 divide-y divide-[#d5d3e4] border-y border-[#d5d3e4]">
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
          <div className="relative h-[420px] lg:h-[527px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/faq-briefing.webp`}
              alt="People at a briefing taking notes"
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
