"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

interface SourceExample {
  id: string;
  label: string;
  badgeText: string;
  badgeStyle: "green" | "purple";
  title: string;
  goodFor: string;
  rows: { label: string; value: string }[];
}

const SOURCE_TYPES: SourceExample[] = [
  {
    id: "original",
    label: "Original document",
    badgeText: "Reviewed",
    badgeStyle: "green",
    title: "Rent Index 2025, full tables",
    goodFor: "stating the figure as a fact, with its limits.",
    rows: [
      { label: "Original publisher", value: "Example Statistics Office" },
      { label: "Published", value: "Jan 15, 2026" },
      { label: "Retrieved", value: "Jan 16, 2026, 09:10 UTC" },
      { label: "Where to look", value: "Table 3, row 2" },
      { label: "Corrections", value: "None found" },
    ],
  },
  {
    id: "news",
    label: "News report",
    badgeText: "Secondary source",
    badgeStyle: "purple",
    title: "“City rents tick up again in late 2025”",
    goodFor: "spotting developments and reactions — not verifying exact numbers.",
    rows: [
      { label: "Publisher", value: "Example Financial Daily" },
      { label: "Published", value: "Jan 15, 2026" },
      { label: "Retrieved", value: "Jan 16, 2026, 10:05 UTC" },
      { label: "Underlying source", value: "Cites Rent Index 2025 without linking Table 3" },
      { label: "Corrections", value: "Verify against primary release" },
    ],
  },
  {
    id: "commentary",
    label: "Commentary",
    badgeText: "Opinion / analysis",
    badgeStyle: "purple",
    title: "“Why urban rent indices understate renewal pressure”",
    goodFor: "surfacing competing hypotheses and possible blind spots.",
    rows: [
      { label: "Author / outlet", value: "Independent Housing Note" },
      { label: "Published", value: "Jan 18, 2026" },
      { label: "Retrieved", value: "Jan 19, 2026, 14:20 UTC" },
      { label: "Basis", value: "Interprets official figures; uses own weighting" },
      { label: "Use as fact?", value: "No — treat as perspective, not proof" },
    ],
  },
];

export default function SourceTypesSection() {
  const [selectedId, setSelectedId] = useState(SOURCE_TYPES[0].id);
  const current = SOURCE_TYPES.find((item) => item.id === selectedId) ?? SOURCE_TYPES[0];

  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[64px]">
        <Reveal>
          <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/source-literacy-desk.webp`}
              alt="Two researchers working at a wooden desk with documents and laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Know what kind of
            <br />
            source you are holding.
          </h2>
          <p className="mt-4 max-w-[540px] text-[18px] leading-[1.55] text-[#46566d] sm:text-[19px]">
            The same news can reach you as a document, a report or an opinion. They are not equal
            evidence.
          </p>

          <div
            className="mt-6 inline-flex flex-wrap gap-1 rounded-[10px] bg-[#f1f0f9] p-1"
            role="tablist"
            aria-label="Source category"
          >
            {SOURCE_TYPES.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`min-h-[38px] rounded-[7px] px-4 py-1.5 text-[15px] font-semibold transition-all ${
                    active
                      ? "bg-white text-[#5a43ea] shadow-[0_1px_4px_rgba(12,18,40,0.1)]"
                      : "text-[#46566d] hover:text-[#171334]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${
                current.badgeStyle === "green"
                  ? "bg-[#ddf5e5] text-[#13602f]"
                  : "bg-[#e7e2ff] text-[#3f2cbf]"
              }`}
            >
              {current.badgeText}
            </span>
            <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
              Illustrative record
            </span>
          </div>

          <h3 className="mt-4 text-[24px] font-bold leading-[1.25] tracking-[-0.24px] text-[#171334]">
            {current.title}
          </h3>
          <p className="mt-2 text-[16px] leading-[1.55] text-[#46566d]">
            <strong className="font-bold text-[#171334]">Good for:</strong> {current.goodFor}
          </p>

          <dl className="mt-5 divide-y divide-[#e5e4ea] border-y border-[#e5e4ea]">
            {current.rows.map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-2.5 text-[15px] leading-[1.5]"
              >
                <dt className="w-[150px] shrink-0 text-[#46566d]">{row.label}</dt>
                <dd className="min-w-0 flex-1 font-semibold text-[#171334]">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5">
            <Link
              href="/trust/evidence-standards"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              More about source verification →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
