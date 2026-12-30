"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const LEGAL_DOCS = [
  {
    title: "Terms of Service",
    summary: "The agreement for using the service.",
    appliesTo: "Use of the website and service",
    version: "[Confirm]",
    inForceFrom: "[Confirm]",
    href: "/legal/terms-of-service",
  },
  {
    title: "Privacy Notice",
    summary: "How personal information is collected, processed, retained and requested.",
    appliesTo: "Visitors, account holders and correspondents",
    version: "[Confirm]",
    inForceFrom: "[Confirm]",
    href: "/legal/privacy-notice",
  },
  {
    title: "AI Terms",
    summary: "Scope, limits and source-verification requirements when AI tools assist workflows.",
    appliesTo: "AI-assisted summaries and formatting features",
    version: "[Confirm]",
    inForceFrom: "[Confirm]",
    href: "/legal/ai-terms",
  },
  {
    title: "Data & Market Information Terms",
    summary: "Entitlement, timing, attribution and reuse restrictions for third-party data.",
    appliesTo: "Market statistics, feeds and source excerpts",
    version: "[Confirm]",
    inForceFrom: "[Confirm]",
    href: "/legal/data-market-information-terms",
  },
];

export default function LegalDocumentsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="legal-documents" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[48px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            The documents
            <br />
            that count.
          </h2>
          <p className="mt-[18px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            This page is a guide to them. If the two ever disagree, the document is right.
          </p>

          <div className="relative mt-[18px] h-[240px] sm:h-[266px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/legal-writing.webp`}
              alt="Hand writing on a governing legal document"
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[16px] bg-white px-7 pb-6 pt-3.5 sm:px-8">
            <ul className="divide-y divide-[#e8e7f1]">
              {LEGAL_DOCS.map((doc, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <li key={doc.title}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[62px] w-full items-center justify-between gap-4 py-[18px] text-left"
                    >
                      <span className="text-[18px] font-semibold leading-[1.35] text-[#171334]">
                        {doc.title}
                      </span>
                      <Image
                        src={`${IMAGE_DIR}/${isOpen ? "doc-minus.svg" : "doc-plus.svg"}`}
                        alt=""
                        width={22}
                        height={22}
                        className="size-[22px] shrink-0"
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-5">
                        <p className="text-[16px] leading-[1.55] text-[#171334]">{doc.summary}</p>

                        <dl className="mt-3.5 divide-y divide-[#e8e7f1] border-t border-[#e8e7f1]">
                          <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                            <dt className="w-[148px] shrink-0 text-[#56637a]">Applies to</dt>
                            <dd className="font-semibold text-[#171334]">{doc.appliesTo}</dd>
                          </div>
                          <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                            <dt className="w-[148px] shrink-0 text-[#56637a]">Version</dt>
                            <dd className="font-semibold text-[#171334]">{doc.version}</dd>
                          </div>
                          <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                            <dt className="w-[148px] shrink-0 text-[#56637a]">In force from</dt>
                            <dd className="font-semibold text-[#171334]">{doc.inForceFrom}</dd>
                          </div>
                        </dl>

                        <div className="mt-2">
                          <Link
                            href={doc.href}
                            className="inline-flex min-h-[36px] items-center text-[15px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                          >
                            View {doc.title} →
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-[#e8e7f1] pt-4">
              <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0_0_0_1.5px_#97a1b5]">
                Documents not yet linked
              </span>
              <p className="text-[16px] leading-[1.55] text-[#171334]">
                Versions, dates and links will be added once legal has confirmed them.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
