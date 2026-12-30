"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const FAQS = [
  {
    q: "Which company is behind Talvrin?",
    a: "Talvrin is a trading name of Zoiko Markets, a Zoiko Financial Group company. Registration details have not been confirmed for this page.",
  },
  {
    q: "Who makes the decisions?",
    a: "Named functional owners handle leadership direction, legal disclosures, editorial review, data rights, AI boundaries, privacy and security. Specific individuals are not listed here until confirmed.",
  },
  {
    q: "Can I see details of the board?",
    a: "Directors, statutory filings and committee charters will appear only after company confirmation and formal legal publication.",
  },
  {
    q: "How is a public claim checked?",
    a: "Every public statement separates review from approval: one knowledgeable reviewer verifies supporting sources before an accountable owner signs off on publication within a stated scope.",
  },
  {
    q: "Can AI approve a statement?",
    a: "No. AI tools may assist with sorting sources or drafting a summary to inspect, but they never count as a source or approve a public claim.",
  },
  {
    q: "Does governance cover every region?",
    a: "Jurisdiction, source ownership and service eligibility are tracked separately. Cross-border rules and approved territories are documented on the dedicated Trust pages once confirmed.",
  },
  {
    q: "How do I report a mistake?",
    a: "Use the concern routing guide above to send public factual errors, evidence questions, privacy requests, security issues or service disruptions to the appropriate page.",
  },
  {
    q: "Where are the current policies?",
    a: "Governing notices live under Legal & Policies, while plain-language summaries and standards live across the Trust Center, Evidence Standards and Compliance Disclosures pages.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#f6f5fb] pb-20 pt-4 lg:pb-[96px]">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[56px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Governance, asked and answered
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
          <div className="relative h-[420px] lg:h-[653px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/faq-loft.webp`}
              alt="Hands typing on a minimalist desk beside a notebook"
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
