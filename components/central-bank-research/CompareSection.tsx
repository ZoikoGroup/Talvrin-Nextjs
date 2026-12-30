"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  IMAGE_DIR,
  SectionIntro,
  SegmentedControl,
  type Tone,
} from "./shared";

type Topic = "rate" | "goal" | "meetings";
type Side = { value: string; note: string };

const topics = [
  { value: "rate", label: "Policy rate" },
  { value: "goal", label: "Price goal" },
  { value: "meetings", label: "Meetings" },
] as const;

const comparisons: Record<
  Topic,
  {
    northland: Side;
    eastmark: Side;
    verdict: string;
    tone: Tone;
    reason: string;
  }
> = {
  rate: {
    northland: { value: "4.00 to 4.25%", note: "Target range for a market rate" },
    eastmark: { value: "2.50%", note: "Rate paid on deposits" },
    verdict: "Do not compare",
    tone: "red",
    reason:
      "One steers a market. The other is a price the bank pays. The gap between them means nothing.",
  },
  goal: {
    northland: { value: "2%", note: "Yearly rise in consumer prices" },
    eastmark: { value: "1 to 3%", note: "Yearly rise in consumer prices" },
    verdict: "Compare with care",
    tone: "amber",
    reason:
      "Both use consumer prices, but one goal is a single point and the other is a range.",
  },
  meetings: {
    northland: { value: "8 a year", note: "Scheduled policy meetings" },
    eastmark: { value: "6 a year", note: "Scheduled policy meetings" },
    verdict: "Can be compared",
    tone: "green",
    reason: "Both count the same thing: policy meetings planned for one year.",
  },
};

const photos = [
  {
    name: "Northland",
    image: "compare-northland-old-town",
    alt: "Old town square seen from the rooftops at sunrise",
  },
  {
    name: "Eastmark",
    image: "compare-eastmark-pavilion",
    alt: "Golden pavilion beside a pond with pine trees",
  },
];

function SideCard({ name, side }: { name: string; side: Side }) {
  return (
    <div className="rounded-[14px] bg-[#f6f5fb] px-[26px] py-[24px]">
      <h3 className="text-[16px] font-semibold leading-[25px] text-[#171334]">
        {name}
      </h3>
      <p className="text-[30px] font-bold leading-[1.3] tracking-[-0.3px] text-[#171334]">
        {side.value}
      </p>
      <p className="mt-[2px] text-[16px] leading-[25px] text-[#56637a]">
        {side.note}
      </p>
    </div>
  );
}

export default function CompareSection() {
  const [topic, setTopic] = useState<Topic>("rate");
  const comparison = comparisons[topic];

  return (
    <section
      id="compare"
      className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
    >
      <Container>
        <SectionIntro
          title={
            <>
              Two banks. What can
              <br className="hidden sm:block" /> you really compare?
            </>
          }
        >
          Choose a topic. Some pairs line up. Others look alike but measure
          different things.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[42px]">
          <div className="grid grid-cols-2 gap-[12px] sm:gap-[20px]">
            {photos.map((photo) => (
              <div
                key={photo.name}
                className="relative h-[240px] overflow-hidden rounded-[16px] bg-[#0a1131] lg:h-[440px]"
              >
                <Image
                  src={`${IMAGE_DIR}/${photo.image}.webp`}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 612px, 50vw"
                  className="object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0)_38%,rgba(10,17,49,0.66)_68%,rgba(10,17,49,0.93)_100%)]"
                />
                <span className="absolute left-3 top-3 rounded-[7px] bg-white px-[11px] py-[4px] text-[16px] font-semibold leading-[24px] text-[#171334] sm:left-[24px] sm:top-[22px]">
                  {photo.name}
                </span>
              </div>
            ))}
          </div>

          <div className="relative mx-auto -mt-[60px] w-[calc(100%-24px)] max-w-[980px] rounded-[16px] bg-white p-5 shadow-[0px_24px_60px_0px_rgba(23,19,52,0.16)] sm:px-[34px] sm:pb-[30px] sm:pt-[28px] lg:-mt-[120px]">
            <div className="flex flex-wrap items-center justify-between gap-[12px]">
              <SegmentedControl
                label="Choose a topic to compare"
                options={topics}
                value={topic}
                onChange={setTopic}
              />
              <Badge>Illustrative</Badge>
            </div>

            <div aria-live="polite">
              <div className="mt-[22px] grid grid-cols-1 items-center gap-[12px] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-[16px]">
                <SideCard name="Northland" side={comparison.northland} />
                <span className="text-center text-[16px] font-semibold text-[#56637a]">
                  and
                </span>
                <SideCard name="Eastmark" side={comparison.eastmark} />
              </div>
              <div className="mt-[20px] flex flex-col items-start gap-x-[14px] gap-y-2 md:flex-row">
                <Badge tone={comparison.tone}>{comparison.verdict}</Badge>
                <p className="text-[17px] leading-[27px] text-[#171334]">
                  {comparison.reason}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
