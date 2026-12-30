"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

type AreaId = "all" | "company" | "research" | "data-ai" | "protection";

interface FunctionRow {
  fn: string;
  decidesAbout: string;
  linkLabel: string;
  href: string;
  area: Exclude<AreaId, "all">;
}

const AREA_TABS: { id: AreaId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "company", label: "Company" },
  { id: "research", label: "Research" },
  { id: "data-ai", label: "Data and AI" },
  { id: "protection", label: "Protection" },
];

const FUNCTIONS: FunctionRow[] = [
  {
    fn: "Company leadership",
    decidesAbout: "Direction, purpose and principles",
    linkLabel: "Mission & Vision →",
    href: "/about-talvrin",
    area: "company",
  },
  {
    fn: "Legal and compliance",
    decidesAbout: "Legal wording and disclosures",
    linkLabel: "Compliance Disclosures →",
    href: "/trust/compliance-disclosures",
    area: "company",
  },
  {
    fn: "Publishing",
    decidesAbout: "What goes public, and how it is corrected",
    linkLabel: "Research Updates →",
    href: "/resources/release-notes",
    area: "research",
  },
  {
    fn: "Research and editorial",
    decidesAbout: "Evidence, methods and interpretation",
    linkLabel: "Methodology →",
    href: "/research/talvrin-methodology",
    area: "research",
  },
  {
    fn: "Product",
    decidesAbout: "What is released, and what it covers",
    linkLabel: "Product Overview →",
    href: "/product/overview",
    area: "company",
  },
  {
    fn: "Data rights",
    decidesAbout: "What may be shown, copied or shared",
    linkLabel: "Data Rights →",
    href: "/trust/data-rights",
    area: "data-ai",
  },
  {
    fn: "AI governance",
    decidesAbout: "What AI may do, and what is said about it",
    linkLabel: "AI Principles →",
    href: "/trust/ai-principles",
    area: "data-ai",
  },
  {
    fn: "Privacy",
    decidesAbout: "How personal information is handled",
    linkLabel: "Privacy →",
    href: "/trust/privacy",
    area: "protection",
  },
  {
    fn: "Security and operations",
    decidesAbout: "Protection and service availability",
    linkLabel: "Security →",
    href: "/trust/security",
    area: "protection",
  },
];

export default function AccountabilitySection() {
  const [selectedArea, setSelectedArea] = useState<AreaId>("all");
  const visibleRows =
    selectedArea === "all"
      ? FUNCTIONS
      : FUNCTIONS.filter((row) => row.area === selectedArea);

  return (
    <section id="accountability" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Who looks after what?
            </h2>
            <p className="mt-4 max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              These are functions, not people or a chain of command. Filter the list to find the one
              you need.
            </p>

            <div
              className="mt-6 inline-flex flex-wrap gap-1 rounded-[10px] bg-[#ebe9f7] p-1"
              role="tablist"
              aria-label="Responsibility area"
            >
              {AREA_TABS.map((tab) => {
                const active = tab.id === selectedArea;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedArea(tab.id)}
                    className={`min-h-[40px] rounded-[7px] px-4 text-[15px] font-semibold transition-all ${
                      active
                        ? "bg-white text-[#3f2cbf] shadow-[0_1px_2px_rgba(23,19,52,0.18)]"
                        : "text-[#3c4a60] hover:text-[#171334]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-[240px] sm:h-[260px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/accountability-side.webp`}
                alt="Team reviewing operational governance responsibilities at a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6 rounded-[16px] bg-white px-6 pb-[18px] pt-[26px]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Function
                  </th>
                  <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Decides about
                  </th>
                  <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Read more
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleRows.map((row) => (
                  <tr key={row.fn} className="border-t border-[#e5e4ea]">
                    <th className="px-3.5 py-[13px] text-[15px] font-semibold leading-[1.55] text-[#171334]">
                      {row.fn}
                    </th>
                    <td className="px-3.5 py-[13px] text-[15px] leading-[1.55] text-[#171334]">
                      {row.decidesAbout}
                    </td>
                    <td className="px-3.5 py-[13px] text-[15px] font-semibold leading-[1.55]">
                      <Link
                        href={row.href}
                        className="text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                      >
                        {row.linkLabel}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Proposed
          </span>
          <p className="text-[16px] leading-[1.55] text-[#171334]">
            Roles are working labels until the company confirms them. This is not an organization
            chart.
          </p>
        </div>
      </Container>
    </section>
  );
}
