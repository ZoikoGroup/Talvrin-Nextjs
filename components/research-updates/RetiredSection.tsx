"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  DetailList,
  h2Class,
  SegmentedControl,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR, labelTone } from "./shared";

type Notice = "Corrected" | "Archived" | "Retracted";

const options = [
  { value: "Corrected", label: "Corrected" },
  { value: "Archived", label: "Archived" },
  { value: "Retracted", label: "Retracted" },
] as const;

const notices: Record<
  Notice,
  { title: string; body: string; details: { label: string; value: string }[] }
> = {
  Corrected: {
    title: "How shop prices are counted in two cities",
    body: "One figure was wrong after the source revised its table. It has been fixed.",
    details: [
      { label: "Affected", value: "Version 2" },
      { label: "Date", value: "Jun 24, 2026" },
      { label: "Reason", value: "Source table revised" },
      { label: "Can I rely on it?", value: "Yes. Use version 3" },
    ],
  },
  Archived: {
    title: "Notes on the old reporting form",
    body: "The form it describes is no longer in use, so the article is kept only as a record.",
    details: [
      { label: "Affected", value: "All versions" },
      { label: "Date", value: "May 15, 2026" },
      { label: "Reason", value: "No longer current" },
      { label: "Can I rely on it?", value: "Only as history. It was not wrong" },
    ],
  },
  Retracted: {
    title: "Estimated bond volumes, March",
    body: "The publisher withdrew the data behind this article, so its conclusion has no support.",
    details: [
      { label: "Affected", value: "All versions" },
      { label: "Date", value: "May 27, 2026" },
      { label: "Reason", value: "Source data withdrawn" },
      { label: "Can I rely on it?", value: "No. The article has been removed" },
    ],
  },
};

export default function RetiredSection() {
  const [active, setActive] = useState<Notice>("Retracted");
  const notice = notices[active];

  return (
    <section className="relative overflow-hidden bg-[#1c160d] py-16 lg:py-[96px]">
      <Image
        src={`${IMAGE_DIR}/retired-boats-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1c160d]/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(28,22,13,0.9)_0%,rgba(28,22,13,0.88)_30%,rgba(28,22,13,0.68)_48%,rgba(28,22,13,0.42)_100%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,690px)] lg:gap-[56px]">
          <Reveal>
            <h2 className={`${h2Class} max-w-[400px] text-white`}>
              Some research is retired. None of it just disappears.
            </h2>
            <p className="mb-[24px] mt-[16px] text-[19px] leading-[1.5] text-[#f0ece2]">
              When an article stops being current or turns out to be wrong, a
              notice takes its place.
            </p>
            <SegmentedControl
              label="Choose a notice"
              options={options}
              value={active}
              onChange={setActive}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div
              aria-live="polite"
              className="rounded-[16px] bg-white px-6 pb-[30px] pt-[34px] sm:px-[38px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone={labelTone[active]}>{active}</Badge>
                <Badge>Illustrative notice</Badge>
              </div>
              <h3 className="mt-[15px] text-[25px] font-semibold leading-[1.35] text-[#171334]">
                {notice.title}
              </h3>
              <p className="mb-[18px] mt-[4px] text-[18px] leading-[28px] text-[#56637a]">
                {notice.body}
              </p>
              <DetailList items={notice.details} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
