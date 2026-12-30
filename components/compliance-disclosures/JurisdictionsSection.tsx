"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const JURISDICTION_TABS = [
  {
    id: "live",
    label: "Where you live",
    image: `${IMAGE_DIR}/jurisdiction-live.webp`,
    alt: "City skyline representing where a reader resides",
    summary: "The country or territory from which you read or access the site.",
    example: "reading from Germany, Singapore, or the United Kingdom.",
    limit: "whether your local rules permit using every feature shown elsewhere.",
  },
  {
    id: "source",
    label: "Where the source is from",
    image: `${IMAGE_DIR}/jurisdiction-source.webp`,
    alt: "Historic temple representing source origin",
    summary: "The jurisdiction of the authority, court, filing office, or publisher.",
    example: "a Japanese ministry release or a US SEC filing.",
    limit: "whether the document applies outside that publishing country.",
  },
  {
    id: "coverage",
    label: "What the research covers",
    image: `${IMAGE_DIR}/jurisdiction-coverage.webp`,
    alt: "Mediterranean coastline representing market research coverage",
    summary: "The markets and places a piece of research is about.",
    example: "a note on European bonds.",
    limit: "whether you can buy them.",
  },
  {
    id: "eligibility",
    label: "Who can use the service",
    image: `${IMAGE_DIR}/jurisdiction-eligibility.webp`,
    alt: "Mountain ridge representing regional eligibility boundaries",
    summary: "The jurisdictions or account classes approved under governing terms.",
    example: "access granted to institutional teams in listed territories.",
    limit: "automatic onboarding where a local authorization is still to be confirmed.",
  },
];

export default function JurisdictionsSection() {
  const [selectedId, setSelectedId] = useState("coverage");
  const current =
    JURISDICTION_TABS.find((tab) => tab.id === selectedId) ?? JURISDICTION_TABS[2];

  return (
    <section id="jurisdictions" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              “Available in” can
              <br />
              mean four things.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              People often mix these up. Being covered by our research does not mean a service is
              offered to you.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {JURISDICTION_TABS.map((tab) => {
            const active = tab.id === current.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(tab.id)}
                className={`group relative flex min-h-[210px] items-end overflow-hidden rounded-[12px] bg-[#171334] px-4 pb-3.5 text-left transition-all ${
                  active
                    ? "shadow-[0_0_0_3px_#ffffff,0_0_0_7px_#6f5bff]"
                    : "hover:opacity-95"
                }`}
              >
                <Image
                  src={tab.image}
                  alt={tab.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 295px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0a10301a] to-[#0a1030d1]"
                />
                <span className="relative z-10 text-[20px] font-bold leading-[1.25] text-white">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </Reveal>

        <Reveal delay={0.14} className="mt-6 rounded-[16px] bg-white px-7 py-8 sm:px-[38px]">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="text-[24px] sm:text-[26px] font-bold leading-[1.3] text-[#171334]">
                {current.label}
              </h3>
              <p className="mt-2 text-[18px] leading-[1.55] text-[#46566d]">{current.summary}</p>
            </div>
            <div className="space-y-3 text-[16px] leading-[1.55] text-[#171334]">
              <p>
                <strong className="font-bold">For example:</strong> {current.example}
              </p>
              <p>
                <strong className="font-bold">It does not tell you:</strong> {current.limit}
              </p>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-[16px] leading-[1.55] text-[#171334]">
          This page does not detect or guess where you are. The list of supported jurisdictions is
          still to be confirmed.
        </p>
      </Container>
    </section>
  );
}
