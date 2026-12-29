"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type RoleItem = {
  id: string;
  role: string;
  question: string;
  cardTitle: string;
  cardBody: string;
  ctaLabel: string;
  ctaHref: string;
};

const roles: RoleItem[] = [
  {
    id: "researcher",
    role: "Independent researcher",
    question: "Can I inspect a metric and its source?",
    cardTitle: "Every value opens its source",
    cardBody:
      "See the definition, period, unit and original document side by side, so you never have to take a number on trust.",
    ctaLabel: "See a source record →",
    ctaHref: "#evidence",
  },
  {
    id: "analyst",
    role: "Financial analyst",
    question: "Can I compare periods and markets fairly?",
    cardTitle: "Five fit checks before any comparison",
    cardBody:
      "Accounting basis, fiscal period overlap, currency units, market hours and availability are checked and surfaced before two series share a chart.",
    ctaLabel: "See comparability checks →",
    ctaHref: "#compare",
  },
  {
    id: "professional",
    role: "Investment professional",
    question: "Can I defend this research view?",
    cardTitle: "Share the reasoning with its lineage",
    cardBody:
      "Saved views keep the exact question, scope, citations and source versions together so colleagues and reviewers can verify every step.",
    ctaLabel: "See a saved research view →",
    ctaHref: "#share",
  },
  {
    id: "compliance",
    role: "Risk and compliance reviewer",
    question: "Is the data licensed, current and qualified?",
    cardTitle: "Clear rights, status and known limits",
    cardBody:
      "Coverage tiers, rights terms, stale flags and missing-data indicators stay attached to every figure without smoothing over gaps.",
    ctaLabel: "See coverage limits →",
    ctaHref: "#quality",
  },
  {
    id: "team",
    role: "Team evaluating Talvrin",
    question: "What would we gain, and what can we access?",
    cardTitle: "Confirmed scope before you start",
    cardBody:
      "Access depends on market coverage, data rights and your team's role, with specifics confirmed before onboarding begins.",
    ctaLabel: "See how access works →",
    ctaHref: "#access",
  },
];

export default function RolesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRole = roles[activeIndex];

  return (
    <section className="bg-white pb-[96px] pt-[95px]">
      <Container>
        <Reveal>
          <h2 className="max-w-[760px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            What do you need to be sure of?
          </h2>
        </Reveal>

        <div className="mt-[40px] grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-[40px]">
          <div
            role="tablist"
            aria-label="Choose your role"
            className="flex flex-col gap-[22.3px]"
          >
            {roles.map((item, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(index)}
                  className={clsx(
                    "flex w-full flex-col items-start border-l-4 px-[20px] py-[17px] text-left transition-colors",
                    isSelected
                      ? "border-[#6f5bff] bg-[#f3f1ff]"
                      : "border-[#dcd9ee] bg-transparent hover:bg-[#f6f5fb]"
                  )}
                >
                  <span className="text-[14.5px] font-semibold leading-[1.5] text-[#56637a]">
                    {item.role}
                  </span>
                  <span className="text-[20px] font-semibold leading-[1.32] text-[#171334]">
                    {item.question}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex min-h-[420px] items-end overflow-hidden rounded-[16px] bg-[#171334] p-[24px] lg:min-h-[500px]">
            <Image
              src="/images/product/financial-analytics/roles-analyst-laptop.webp"
              alt="Hands writing notes beside a laptop"
              fill
              sizes="(min-width: 1024px) 646px, 100vw"
              className="object-cover"
            />
            <div className="relative z-10 w-full rounded-[16px] bg-white px-[26px] pb-[16px] pt-[24px] shadow-[0px_16px_20px_rgba(8,17,31,0.3)]">
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                {activeRole.cardTitle}
              </h3>
              <p className="pt-[7.4px] text-[16px] leading-[24.8px] text-[#46566d]">
                {activeRole.cardBody}
              </p>
              <Link
                href={activeRole.ctaHref}
                className="inline-flex min-h-[44px] items-center pb-[9.91px] pt-[9.09px] text-[16px] font-semibold leading-[1.55] text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
              >
                {activeRole.ctaLabel}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
