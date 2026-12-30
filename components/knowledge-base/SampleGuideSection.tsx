"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const parts: {
  name: string;
  numbered?: boolean;
  items: { title: string; body: string }[];
}[] = [
  {
    name: "Before you start",
    items: [
      {
        title: "Have one claim in mind",
        body: "A single figure or quote is enough. Do not check a whole report at once.",
      },
      {
        title: "Know where you found it",
        body: "Keep the page or document open, so you can go back to it.",
      },
    ],
  },
  {
    name: "Three steps",
    numbered: true,
    items: [
      {
        title: "Open the source itself",
        body: "Not a summary of it. Check that the publisher’s name is the one you expected.",
      },
      {
        title: "Read its dates and version",
        body: "Find the day it was published, and check whether a newer version exists.",
      },
      {
        title: "Compare what it covers with what you claim",
        body: "Same place, same period, same unit? If one is different, say so in your notes.",
      },
    ],
  },
  {
    name: "How to know it worked",
    items: [
      {
        title: "You can name the source",
        body: "Its publisher, its date and its version, without looking them up again.",
      },
      {
        title: "Your claim matches what it covers",
        body: "Or your notes say exactly where the two differ.",
      },
    ],
  },
  {
    name: "If it did not",
    items: [
      {
        title: "The source will not open",
        body: "Look for it on the publisher’s own site, and note the time you tried.",
      },
      {
        title: "The source says something else",
        body: "Change the claim, not the source. If you cannot settle it, mark it as not checked.",
      },
    ],
  },
];

export default function SampleGuideSection() {
  const [active, setActive] = useState(1);
  const part = parts[active];
  const List = part.numbered ? "ol" : "ul";

  return (
    <section
      id="sample-guide"
      className="scroll-mt-20 bg-white py-16 lg:py-[96px]"
    >
      <Container>
        <Reveal className="relative h-[220px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[300px]">
          <Image
            src={`${IMAGE_DIR}/sample-guide-coding-team.webp`}
            alt="Two people working at a desk with several screens of code"
            fill
            sizes="(min-width: 1310px) 1246px, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-[44px] grid grid-cols-1 items-start gap-8 lg:grid-cols-[234px_minmax(0,820px)] lg:gap-[48px]"
        >
          <div role="group" aria-labelledby="kb-parts-label">
            <p
              id="kb-parts-label"
              className="mb-[9px] text-[16px] font-semibold leading-[25px] text-[#171334]"
            >
              In this guide
            </p>
            {parts.map((item, idx) => {
              const isActive = idx === active;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(idx)}
                  className={clsx(
                    "block min-h-[44px] w-full cursor-pointer border-l-[3px] px-[14px] text-left text-[16px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5a43ea]",
                    isActive
                      ? "border-[#5a43ea] font-semibold text-[#3f2cbf]"
                      : "border-[#dcd7f2] text-[#171334] hover:border-[#a99bff]",
                  )}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <div>
            <div className="flex flex-wrap gap-[14px]">
              <Badge>Sample guide</Badge>
              <Badge tone="violet">Task guide</Badge>
            </div>
            <h2 className={`${h2Class} mt-[16px] text-[#171334]`}>
              Inspect evidence context
            </h2>
            <p className="mt-[12px] text-[19px] leading-[1.5] text-[#46566d]">
              A quick check to do before you rely on any figure or quote.
            </p>
            <p className="mb-[26px] mt-[12px] text-[14.5px] leading-[22px] text-[#56637a]">
              Reviewed June 9, 2026. Version 2. For anyone doing research.
            </p>

            <div aria-live="polite" className="lg:min-h-[276px]">
              <h3 className="sr-only">{part.name}</h3>
              <List>
                {part.items.map((item, idx) => (
                  <li
                    key={item.title}
                    className="flex gap-[20px] border-t border-[#e5e4ea] py-[18px]"
                  >
                    {part.numbered && (
                      <span
                        aria-hidden="true"
                        className="flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[#efecff] text-[16px] font-semibold text-[#3f2cbf]"
                      >
                        {idx + 1}
                      </span>
                    )}
                    <div>
                      <h4 className="text-[20px] font-semibold leading-[28px] text-[#171334]">
                        {item.title}
                      </h4>
                      <p className="mt-[2px] text-[16px] leading-[25px] text-[#56637a]">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </List>
            </div>

            <div className="mt-[22px] flex flex-wrap gap-[10px]">
              <button
                type="button"
                disabled={active === 0}
                onClick={() => setActive(active - 1)}
                className="min-h-[50px] cursor-pointer rounded-[8px] border border-[#c4c2d6] bg-white px-[26px] text-[17px] font-semibold text-[#171334] transition-colors hover:bg-[#f6f5fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Back
              </button>
              <button
                type="button"
                disabled={active === parts.length - 1}
                onClick={() => setActive(active + 1)}
                className="min-h-[50px] cursor-pointer rounded-[8px] bg-[#6f5bff] px-[27px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Next part
              </button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
