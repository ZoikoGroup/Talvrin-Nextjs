"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const metadataRows = [
  { label: "Saved", value: "Mar 14, 2026, 10:05 UTC" },
  { label: "Version", value: "3, reviewed by its author" },
  { label: "Scope", value: "FY2021 to FY2025, fiscal years, USD" },
  { label: "Access", value: "Your workspace only" },
];

const evidenceList = [
  {
    title: "Annual Report FY2025",
    detail: "Example Issuer A. Version 2, replaces 412.0",
  },
  {
    title: "Annual Report FY2024",
    detail: "Example Issuer A. Version 1",
  },
  {
    title: "Operating margin definition",
    detail: "Operating income ÷ revenue × 100",
  },
];

const citationText =
  "Example Issuer A, Annual Report FY2025, p. 48. Version 2, published Mar 12, 2026, retrieved Mar 13, 2026.";

export default function ShareViewSection() {
  const [feedback, setFeedback] = useState<string | null>(null);

  function handleShowCitation() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(citationText).catch(() => {});
    }
    setFeedback("Citation copied for reference (illustrative record).");
  }

  function handleExport() {
    setFeedback(
      "Export package preview: CSV + source manifest for 3 linked items (synthetic example)."
    );
  }

  return (
    <section id="share" className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col gap-[16px]">
            <div className="relative h-[280px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[330px]">
              <Image
                src="/images/product/financial-analytics/share-research-team.webp"
                alt="Research team working together with laptops"
                fill
                sizes="(min-width: 1024px) 493px, 100vw"
                className="object-cover"
              />
            </div>

            <h2 className="pt-[12px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Share the reasoning, not just the result.
            </h2>

            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              A saved research view keeps the question, filters, sources and
              versions together, so someone else can check your work.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="flex flex-col gap-[7px] rounded-[16px] border border-[#e1e0ec] bg-white px-[34px] pb-[34px] pt-[30px] shadow-[0px_24px_30px_rgba(23,19,52,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <p className="text-[16px] font-semibold leading-[1.55] text-[#56637a]">
                  Research view
                </p>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative example
                </span>
              </div>

              <h3 className="text-[24px] font-bold leading-[32.94px] text-[#171334] sm:text-[27px]">
                Is Example Issuer A’s margin improving on a like-for-like basis?
              </h3>

              <dl className="pt-[9px]">
                {metadataRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-col gap-1 border-t border-[#e8e7f1] py-[10px] sm:flex-row sm:items-start sm:gap-[14px]"
                  >
                    <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                      {row.label}
                    </dt>
                    <dd className="flex-1 text-[15px] font-semibold leading-[1.45] text-[#171334]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <h4 className="pt-[11px] text-[16px] font-bold leading-[1.55] text-[#171334]">
                Evidence in this view
              </h4>

              <ul className="flex flex-col gap-[8px] pt-[1px]">
                {evidenceList.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-[13px] rounded-[10px] bg-[#f6f5fb] px-[14px] py-[11px]"
                  >
                    <Image
                      src="/images/product/financial-analytics/icon-document-evidence.svg"
                      alt=""
                      width={22}
                      height={22}
                      unoptimized
                      className="shrink-0"
                    />
                    <div className="flex flex-col">
                      <span className="text-[16px] font-semibold leading-[1.35] text-[#171334]">
                        {item.title}
                      </span>
                      <span className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        {item.detail}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-[12px] pt-[13px]">
                <button
                  type="button"
                  onClick={handleShowCitation}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] bg-[#6f5bff] px-[26px] text-[16px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
                >
                  Show citation
                </button>
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] border border-[#b9bfd0] bg-white px-[26px] text-[16px] font-semibold text-[#171334] transition-colors hover:bg-[#f6f5fb]"
                >
                  Export
                </button>
              </div>

              <p className="pt-[6px] text-[14.5px] leading-[1.5] text-[#171334]">
                {citationText}
              </p>

              {feedback && (
                <p
                  role="status"
                  className="pt-1 text-[13.5px] font-semibold text-[#4a35d0]"
                >
                  {feedback}
                </p>
              )}
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
