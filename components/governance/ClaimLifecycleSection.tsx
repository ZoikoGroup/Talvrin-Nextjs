"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

interface ClaimStage {
  id: string;
  label: string;
  badgeStyle: "green" | "amber" | "purple";
  claim: string;
  description: string;
  visibleToYou: string;
  edition: string;
  scope: string;
}

const STAGES: ClaimStage[] = [
  {
    id: "draft",
    label: "Draft",
    badgeStyle: "purple",
    claim: "“Working sentence prepared by the author; citations not yet checked.”",
    description: "Exists only in internal review workspaces until sources are attached.",
    visibleToYou: "No",
    edition: "Unpublished draft",
    scope: "Internal working text",
  },
  {
    id: "under-review",
    label: "Under review",
    badgeStyle: "amber",
    claim: "“A reviewer is verifying source pages, timestamps and exclusions.”",
    description: "Held back from publication while a second person checks the wording.",
    visibleToYou: "No",
    edition: "Pending review",
    scope: "Pre-publication check",
  },
  {
    id: "approved-not-public",
    label: "Approved, not public",
    badgeStyle: "purple",
    claim: "“Signed off by a named owner, scheduled or awaiting release window.”",
    description: "Approval alone does not make a claim live on the public site.",
    visibleToYou: "No",
    edition: "Version 2 (staged)",
    scope: "Awaiting release",
  },
  {
    id: "public",
    label: "Public",
    badgeStyle: "green",
    claim: "“Demo Service A keeps a copy of each corrected notice.”",
    description: "The approved words, their scope and the review date.",
    visibleToYou: "Yes",
    edition: "Version 2",
    scope: "Demo Service A only",
  },
  {
    id: "review-due",
    label: "Review due",
    badgeStyle: "amber",
    claim: "“Statement remains visible while scheduled periodic re-verification runs.”",
    description: "Triggered when the review interval expires or a linked source changes.",
    visibleToYou: "Yes (flagged for review)",
    edition: "Version 2",
    scope: "Pending fresh check",
  },
  {
    id: "expired",
    label: "Expired",
    badgeStyle: "amber",
    claim: "“Time-bound statement past its stated validity date.”",
    description: "Marked inactive instead of staying presented as current fact.",
    visibleToYou: "Archived / notice shown",
    edition: "Version 1 (closed)",
    scope: "Period ended",
  },
  {
    id: "withdrawn",
    label: "Withdrawn",
    badgeStyle: "amber",
    claim: "“Statement removed because evidence or rights could no longer support it.”",
    description: "Historical log preserves when and why it was withdrawn.",
    visibleToYou: "Withdrawal note only",
    edition: "Withdrawn",
    scope: "No longer relied upon",
  },
  {
    id: "replaced",
    label: "Replaced",
    badgeStyle: "purple",
    claim: "“New version published with a visible link back to the prior edition.”",
    description: "Keeps old references traceable without confusing readers.",
    visibleToYou: "Superseded by Version 3",
    edition: "Version 2 (prior)",
    scope: "Linked to current version",
  },
];

const CHIP_STYLES = {
  green: "bg-[#ddf5e5] text-[#13602f]",
  amber: "bg-[#fff0d2] text-[#7a4b00]",
  purple: "bg-[#e7e2ff] text-[#3f2cbf]",
};

export default function ClaimLifecycleSection() {
  const [selectedId, setSelectedId] = useState("public");
  const current = STAGES.find((item) => item.id === selectedId) ?? STAGES[3];

  return (
    <section
      id="claim-lifecycle"
      className="relative overflow-hidden bg-[#0c140c] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/claim-lifecycle-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#060e08]/60" />

      <Container className="relative z-10">
        <Reveal className="max-w-[640px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            A public claim has
            <br />
            a life of its own.
          </h2>
          <p className="mt-4 max-w-[560px] text-[18px] leading-[1.55] text-white sm:text-[19px]">
            Choose a stage to see what a visitor would find on the website. Most stages are
            invisible, and that is the point.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            role="tablist"
            aria-label="Stage of a claim"
          >
            {STAGES.map((stage) => {
              const active = stage.id === current.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(stage.id)}
                  className={`flex min-h-[62px] items-center rounded-[12px] border px-4 py-4 text-left text-[16px] font-semibold leading-[1.3] transition-all ${
                    active
                      ? "border-white bg-white text-[#171334]"
                      : "border-white/50 bg-[#08120e99] text-white hover:border-white/80 hover:bg-[#08120ecc]"
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>

          <Reveal delay={0.08}>
            <div className="rounded-[16px] bg-white px-7 py-8 sm:px-9">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span
                  className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${
                    CHIP_STYLES[current.badgeStyle]
                  }`}
                >
                  {current.label}
                </span>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Fictional claim
                </span>
              </div>

              <p className="mt-4 text-[21px] sm:text-[23px] font-bold leading-[1.35] text-[#171334]">
                {current.claim}
              </p>
              <p className="mt-2 text-[17px] leading-[1.55] text-[#46566d]">
                {current.description}
              </p>

              <dl className="mt-5 divide-y divide-[#e8e7f1] border-t border-[#e8e7f1]">
                <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[148px] shrink-0 text-[#56637a]">Visible to you?</dt>
                  <dd className="flex-1 font-semibold text-[#171334]">{current.visibleToYou}</dd>
                </div>
                <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[148px] shrink-0 text-[#56637a]">Edition</dt>
                  <dd className="flex-1 font-semibold text-[#171334]">{current.edition}</dd>
                </div>
                <div className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                  <dt className="w-[148px] shrink-0 text-[#56637a]">Scope</dt>
                  <dd className="flex-1 font-semibold text-[#171334]">{current.scope}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14} className="mt-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Proposed
          </span>
          <p className="text-[16px] leading-[1.55] text-white">
            Approval means a person agreed to publish. It is not a certificate or an outside audit.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
