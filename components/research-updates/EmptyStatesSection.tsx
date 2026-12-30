"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  h2Class,
  SegmentedControl,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./shared";

type State = "none" | "match" | "down" | "restricted";

const options = [
  { value: "none", label: "Nothing published" },
  { value: "match", label: "No match" },
  { value: "down", label: "Service down" },
  { value: "restricted", label: "Restricted" },
] as const;

const messages: Record<State, { title: string; body: string; action: string }> =
  {
    none: {
      title: "No research updates have been published yet",
      body: "There is nothing to show, for anyone. It is not a problem with your search.",
      action: "read the methodology or browse the library.",
    },
    match: {
      title: "No updates match your filters",
      body: "Updates exist, but none of them fit what you chose.",
      action: "remove a filter or pick another topic.",
    },
    down: {
      title: "Updates cannot be loaded right now",
      body: "The problem is on our side. It does not mean that nothing has changed.",
      action: "try again in a few minutes.",
    },
    restricted: {
      title: "This update is not open to you",
      body: "It exists, but your access does not include it.",
      action: "return to the updates that are open to everyone.",
    },
  };

export default function EmptyStatesSection() {
  const [state, setState] = useState<State>("none");
  const message = messages[state];

  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <Reveal className="relative h-[220px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[300px]">
          <Image
            src={`${IMAGE_DIR}/empty-night-office.webp`}
            alt="Person wearing headphones working at monitors at night"
            fill
            sizes="(min-width: 1310px) 1246px, 100vw"
            className="object-cover object-[75%_center]"
          />
        </Reveal>
        <div className="mt-[48px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,486fr)_minmax(0,690fr)] lg:gap-[64px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              An empty page
              <br className="hidden sm:block" /> should explain itself.
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              “Nothing here” can mean four different things. Choose one to see
              the message a reader would get.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SegmentedControl
              label="Choose a reason"
              options={options}
              value={state}
              onChange={setState}
            />
            <div
              aria-live="polite"
              className="mt-[20px] rounded-[16px] bg-[#f6f5fb] px-6 py-[28px] sm:px-[34px]"
            >
              <h3 className="text-[25px] font-semibold leading-[1.45] text-[#171334]">
                {message.title}
              </h3>
              <p className="mt-[6px] text-[18px] leading-[28px] text-[#56637a]">
                {message.body}
              </p>
              <p className="mt-[14px] text-[16px] leading-[25px] text-[#171334]">
                <strong className="font-semibold">What you can do:</strong>{" "}
                {message.action}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
