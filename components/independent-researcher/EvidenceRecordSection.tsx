"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

interface SourceDetail {
  id: 1 | 2 | 3;
  heading: string;
  tag: string;
  tagStyle: "green" | "purple";
  publisher: string;
  published: string;
  retrieved: string;
  whereToLook: string;
  note: string;
}

const SOURCES: Record<1 | 2 | 3, SourceDetail> = {
  1: {
    id: 1,
    heading: "Monetary policy decision, December 2025",
    tag: "Original document",
    tagStyle: "green",
    publisher: "Example Central Bank",
    published: "Dec 11, 2025",
    retrieved: "Dec 11, 2025, 13:15 UTC",
    whereToLook: "Press release, paragraph 2",
    note: "Directly supports the rate decision. States the +0.25 percentage point move and vote count.",
  },
  2: {
    id: 2,
    heading: "Consumer prices, December 2025",
    tag: "Original data",
    tagStyle: "green",
    publisher: "Example Statistics Office",
    published: "Feb 12, 2026, revised",
    retrieved: "Feb 13, 2026",
    whereToLook: "Table 4, total",
    note: "Directly supports the sentence. This table replaced the one published on January 15.",
  },
  3: {
    id: 3,
    heading: "Market commentary roundup, late 2025",
    tag: "Commentary",
    tagStyle: "purple",
    publisher: "Example Fixed Income Desk",
    published: "Dec 18, 2025",
    retrieved: "Dec 19, 2025",
    whereToLook: "Outlook section, bullet 1",
    note: "Attributed expectation, not an official bank forecast. Kept separate from primary policy documents.",
  },
};

export default function EvidenceRecordSection() {
  const [version, setVersion] = useState<"current" | "first">("current");
  const [activeSource, setActiveSource] = useState<1 | 2 | 3>(2);
  const src = SOURCES[activeSource];

  return (
    <section id="record" className="relative overflow-hidden bg-[#171334] py-20 lg:py-[96px]">
      <Image
        src={`${IMAGE_DIR}/record-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#171334]/85"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
              Every sentence should
              <br />
              show its working.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#c4c8e2] sm:text-[19px]">
              Press a number to see what stands behind that sentence. Switch versions to see what was
              corrected.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-11 overflow-hidden rounded-[16px] bg-white shadow-[0_24px_50px_rgba(12,18,40,0.45)]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            {/* Left panel: Versioned record & inline footnotes */}
            <div className="px-6 py-8 sm:px-9 sm:py-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                  className="inline-flex rounded-[10px] bg-[#f1f0f9] p-1"
                  role="tablist"
                  aria-label="Record version"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={version === "current"}
                    onClick={() => setVersion("current")}
                    className={`min-h-[38px] rounded-[7px] px-4 py-1.5 text-[15px] font-semibold transition-all ${
                      version === "current"
                        ? "bg-white text-[#5a43ea] shadow-[0_1px_4px_rgba(12,18,40,0.1)]"
                        : "text-[#46566d] hover:text-[#171334]"
                    }`}
                  >
                    Current version
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={version === "first"}
                    onClick={() => setVersion("first")}
                    className={`min-h-[38px] rounded-[7px] px-4 py-1.5 text-[15px] font-semibold transition-all ${
                      version === "first"
                        ? "bg-white text-[#5a43ea] shadow-[0_1px_4px_rgba(12,18,40,0.1)]"
                        : "text-[#46566d] hover:text-[#171334]"
                    }`}
                  >
                    First version
                  </button>
                </div>

                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative record
                </span>
              </div>

              <h3 className="mt-6 text-[24px] font-bold leading-[1.25] tracking-[-0.24px] text-[#171334]">
                Interest rates and prices in Example Country, late 2025
              </h3>

              <p className="mt-4 text-[18px] sm:text-[20px] leading-[1.65] text-[#232744]">
                The central bank raised its policy rate by 0.25 points on December 11.{" "}
                <button
                  type="button"
                  onClick={() => setActiveSource(1)}
                  aria-label="Inspect source 1"
                  className={`mx-1 inline-flex size-[28px] items-center justify-center rounded-[6px] text-[14px] font-bold align-middle transition-colors ${
                    activeSource === 1
                      ? "bg-[#5a43ea] text-white"
                      : "bg-[#e7e2ff] text-[#3f2cbf] hover:bg-[#d8d0ff]"
                  }`}
                >
                  1
                </button>{" "}
                Prices rose{" "}
                {version === "current" ? (
                  <>
                    <del className="text-[#46566d] decoration-[#46566d] decoration-2">3.4%</del>{" "}
                    <strong className="font-bold text-[#171334]">3.1%</strong>
                  </>
                ) : (
                  <strong className="font-bold text-[#171334]">3.4%</strong>
                )}{" "}
                over the year to December.{" "}
                <button
                  type="button"
                  onClick={() => setActiveSource(2)}
                  aria-label="Inspect source 2"
                  className={`mx-1 inline-flex size-[28px] items-center justify-center rounded-[6px] text-[14px] font-bold align-middle transition-colors ${
                    activeSource === 2
                      ? "bg-[#5a43ea] text-white"
                      : "bg-[#e7e2ff] text-[#3f2cbf] hover:bg-[#d8d0ff]"
                  }`}
                >
                  2
                </button>{" "}
                Some commentators expect a cut this year.{" "}
                <button
                  type="button"
                  onClick={() => setActiveSource(3)}
                  aria-label="Inspect source 3"
                  className={`mx-1 inline-flex size-[28px] items-center justify-center rounded-[6px] text-[14px] font-bold align-middle transition-colors ${
                    activeSource === 3
                      ? "bg-[#5a43ea] text-white"
                      : "bg-[#e7e2ff] text-[#3f2cbf] hover:bg-[#d8d0ff]"
                  }`}
                >
                  3
                </button>
              </p>

              <div className="mt-5 rounded-[10px] border-l-[3px] border-[#b77400] bg-[#fff0d2]/60 px-[18px] py-3.5 text-[15px] leading-[1.55] text-[#171334]">
                {version === "current"
                  ? "Corrected on February 13, 2026. The statistics office revised its figure from 3.4% to 3.1%."
                  : "First version published on January 24, 2026, before the statistics office issued its February 12 revision."}
              </div>

              <dl className="mt-6 divide-y divide-[#e5e4ea] border-y border-[#e5e4ea]">
                <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[150px] shrink-0 text-[#46566d]">Method</dt>
                  <dd className="font-semibold text-[#171334]">Document review, version 1.2</dd>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[150px] shrink-0 text-[#46566d]">Scope</dt>
                  <dd className="font-semibold text-[#171334]">
                    One country, October to December 2025
                  </dd>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[150px] shrink-0 text-[#46566d]">Reviewed</dt>
                  <dd className="font-semibold text-[#171334]">
                    {version === "current" ? "Feb 13, 2026" : "Jan 24, 2026"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right panel: Active citation inspector */}
            <aside className="flex flex-col justify-between border-t border-[#e5e4ea] bg-[#f6f5fb] px-6 py-8 sm:px-9 sm:py-10 lg:border-l lg:border-t-0">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[1.3px] text-[#5a43ea]">
                  Source {src.id}
                </p>
                <h4 className="mt-2 text-[22px] font-bold leading-[1.3] text-[#171334]">
                  {src.heading}
                </h4>

                <div className="mt-3">
                  <span
                    className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${
                      src.tagStyle === "green"
                        ? "bg-[#ddf5e5] text-[#13602f]"
                        : "bg-[#e7e2ff] text-[#3f2cbf]"
                    }`}
                  >
                    {src.tag}
                  </span>
                </div>

                <dl className="mt-5 divide-y divide-[#dcdaea] border-y border-[#dcdaea]">
                  <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                    <dt className="w-[118px] shrink-0 text-[#46566d]">Publisher</dt>
                    <dd className="font-semibold text-[#171334]">{src.publisher}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                    <dt className="w-[118px] shrink-0 text-[#46566d]">Published</dt>
                    <dd className="font-semibold text-[#171334]">
                      {version === "first" && src.id === 2 ? "Jan 15, 2026" : src.published}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                    <dt className="w-[118px] shrink-0 text-[#46566d]">Retrieved</dt>
                    <dd className="font-semibold text-[#171334]">{src.retrieved}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 py-2.5 text-[15px]">
                    <dt className="w-[118px] shrink-0 text-[#46566d]">Where to look</dt>
                    <dd className="font-semibold text-[#171334]">{src.whereToLook}</dd>
                  </div>
                </dl>

                <p className="mt-5 text-[15.5px] leading-[1.6] text-[#46566d]">
                  {version === "first" && src.id === 2
                    ? "Original January release table before the statistics office issued its February 12 correction."
                    : src.note}
                </p>
              </div>
            </aside>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
