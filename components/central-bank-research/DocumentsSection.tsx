"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  h2Class,
  IMAGE_DIR,
  SegmentedControl,
  type Tone,
} from "./shared";

type Kind = "Statement" | "Minutes" | "Speech" | "Report" | "Commentary";

const kindTone: Record<Kind, Tone> = {
  Statement: "green",
  Minutes: "violet",
  Speech: "amber",
  Report: "violet",
  Commentary: "outline",
};

const documents: {
  title: string;
  source: string;
  kind: Kind;
  weight: string;
}[] = [
  {
    title: "Policy statement, June 2026",
    source: "Example Bank of Northland, Jun 17",
    kind: "Statement",
    weight: "The decision itself, in the bank’s words.",
  },
  {
    title: "Minutes of the May meeting",
    source: "Example Bank of Northland, Jun 10",
    kind: "Minutes",
    weight:
      "What members discussed. Published weeks later. It adds reasons, not a new decision.",
  },
  {
    title: "“Prices and patience”",
    source: "Deputy governor, Example Bank of Northland, Jun 5",
    kind: "Speech",
    weight: "One official’s view. It does not bind the institution.",
  },
  {
    title: "Quarterly economic report",
    source: "Example Monetary Authority of Eastmark, May 28",
    kind: "Report",
    weight: "Data and projections. Projections are not promises.",
  },
  {
    title: "“Why rates may fall soon”",
    source: "Example Daily News, Jun 18",
    kind: "Commentary",
    weight:
      "Written by a journalist, not the bank. Kept separate from official documents.",
  },
];

const filters = [
  { value: "All", label: "All" },
  { value: "Statement", label: "Statement" },
  { value: "Minutes", label: "Minutes" },
  { value: "Speech", label: "Speech" },
  { value: "Report", label: "Report" },
  { value: "Commentary", label: "Commentary" },
] as const;

export default function DocumentsSection() {
  const [filter, setFilter] = useState<Kind | "All">("All");
  const visible = documents.filter(
    (item) => filter === "All" || item.kind === filter,
  );

  return (
    <section
      id="documents"
      className="scroll-mt-20 bg-white py-16 lg:py-[96px]"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-[56px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              A speech is not a decision.
            </h2>
            <p className="mt-[16px] text-[19px] leading-[1.5] text-[#46566d]">
              Central banks publish many kinds of text. Each carries a different
              weight, so every entry says what it is and who was speaking.
            </p>
          </Reveal>
          <Reveal
            delay={0.1}
            className="relative h-[240px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[300px]"
          >
            <Image
              src={`${IMAGE_DIR}/documents-briefing-audience.webp`}
              alt="Audience listening to a speaker at a briefing"
              fill
              sizes="(min-width: 1024px) 592px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-[36px]">
          <div className="flex flex-wrap items-center justify-between gap-[12px] pb-[14px]">
            <SegmentedControl
              label="Filter documents by type"
              options={filters}
              value={filter}
              onChange={setFilter}
            />
            <Badge>Illustrative documents</Badge>
          </div>
          <ul>
            {visible.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 items-center gap-x-[24px] gap-y-3 border-t border-[#dcdaea] py-[20px] lg:min-h-[92px] lg:grid-cols-[410px_174px_minmax(0,1fr)]"
              >
                <div>
                  <h3 className="text-[19px] font-semibold leading-[1.4] text-[#171334]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[22px] text-[#56637a]">
                    {item.source}
                  </p>
                </div>
                <div>
                  <Badge tone={kindTone[item.kind]}>{item.kind}</Badge>
                </div>
                <p className="text-[16px] leading-[25px] text-[#171334]">
                  {item.weight}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
