"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  DetailList,
  SectionIntro,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR, labelTone, type Label } from "./shared";

const events: {
  step: string;
  label: Label | null;
  title: string;
  body: string;
  listed: string;
  version: string;
}[] = [
  {
    step: "Published",
    label: "New",
    title: "The note appears for the first time",
    body: "It gets an address and a first publication date.",
    listed: "Yes",
    version: "1",
  },
  {
    step: "Revised",
    label: "Updated",
    title: "A new section is added",
    body: "Readers get something they did not have before, so the note moves up.",
    listed: "Yes",
    version: "2",
  },
  {
    step: "Typo fixed",
    label: null,
    title: "A comma is corrected",
    body: "Nothing a reader relies on has changed. The note does not move.",
    listed: "No",
    version: "2",
  },
  {
    step: "Corrected",
    label: "Corrected",
    title: "A wrong figure is fixed",
    body: "The old and new figures are both shown, with the reason.",
    listed: "Yes",
    version: "3",
  },
  {
    step: "Checked",
    label: "Reviewed",
    title: "An editor reads it again",
    body: "Everything still holds, so the text stays the same.",
    listed: "Yes",
    version: "3",
  },
  {
    step: "Retired",
    label: "Archived",
    title: "The note is no longer current",
    body: "It was not wrong. A notice explains why it is no longer kept up to date.",
    listed: "Yes",
    version: "3",
  },
];

export default function LifecycleSection() {
  const [active, setActive] = useState(2);
  const event = events[active];

  return (
    <section className="bg-[#f6f5fb] py-16 lg:py-[96px]">
      <Container>
        <SectionIntro title="The life of one article.">
          A made-up note goes through six events. Its address and its first
          publication date never change.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[42px]">
          <div
            role="group"
            aria-label="Choose an event"
            className="grid grid-cols-2 gap-[10px] sm:grid-cols-3 lg:grid-cols-6"
          >
            {events.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.step}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={clsx(
                    "min-h-[66px] cursor-pointer rounded-[12px] border px-[14px] py-[10px] text-left font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]",
                    isActive
                      ? "border-[#5a43ea] bg-[#5a43ea] text-white"
                      : "border-[#c4c2d6] bg-white text-[#171334] hover:border-[#5a43ea]",
                  )}
                >
                  <span className="block text-[14.5px] leading-[22px]">
                    {idx + 1}
                  </span>
                  <span className="block text-[16px] leading-[22px]">
                    {item.step}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-[22px] grid grid-cols-1 overflow-hidden rounded-[16px] bg-white lg:grid-cols-3">
            <div className="relative h-[240px] lg:h-auto">
              <Image
                src={`${IMAGE_DIR}/lifecycle-spiral-staircase.webp`}
                alt="Person walking down a wooden spiral staircase, seen from above"
                fill
                sizes="(min-width: 1024px) 415px, 100vw"
                className="object-cover"
              />
            </div>
            <div
              aria-live="polite"
              className="px-6 py-[36px] sm:px-[40px] lg:col-span-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone={event.label ? labelTone[event.label] : "outline"}>
                  {event.label ?? "No label"}
                </Badge>
                <Badge>Fictional example</Badge>
              </div>
              <h3 className="mt-[14px] text-[27px] font-semibold leading-[1.4] text-[#171334]">
                {event.title}
              </h3>
              <p className="mb-[18px] mt-[6px] text-[18px] leading-[28px] text-[#56637a]">
                {event.body}
              </p>
              <DetailList
                items={[
                  { label: "Shown in the list?", value: event.listed },
                  { label: "Version", value: event.version },
                  { label: "First published", value: "Never changes" },
                  { label: "Address", value: "Never changes" },
                ]}
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
