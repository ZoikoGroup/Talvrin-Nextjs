"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const problems = [
  {
    symptom: "A source will not open",
    meaning:
      "The publisher’s site is down, or the document has moved. It does not mean the document was withdrawn.",
    steps: [
      "Wait a few minutes and try once more.",
      "Look for the document on the publisher’s own site.",
      "If you find nothing, note the time and mark the claim as not checked.",
    ],
  },
  {
    symptom: "I am not allowed to see it",
    meaning:
      "The source needs its own access, or its publisher limits who can read it. It does not mean the source is wrong.",
    steps: [
      "Check that you are signed in with the account you expected.",
      "Look for a public version on the publisher’s own site.",
      "If there is none, say in your notes that you could not read it.",
    ],
  },
  {
    symptom: "It looks out of date",
    meaning:
      "The source changed after you saved it, or nobody has checked it since. Those are two different things.",
    steps: [
      "Compare the published date with the date it was last checked.",
      "Open the source and look for a newer version.",
      "If there is one, check whether your claim still holds.",
    ],
  },
  {
    symptom: "I cannot find monitoring",
    meaning:
      "Monitoring has not been confirmed as available. You have not missed a setting.",
    steps: [
      "Check the label on the guide to see whether the feature is released.",
      "Until then, keep a list of the sources you want to watch.",
      "Open them again on a day you choose, and note what changed.",
    ],
  },
];

export default function TroubleshootingSection() {
  const [active, setActive] = useState(0);
  const problem = problems[active];

  return (
    <section
      id="troubleshooting"
      className="relative scroll-mt-20 overflow-hidden bg-[#070911] py-16 lg:py-[94px]"
    >
      <Image
        src={`${IMAGE_DIR}/troubleshooting-night-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-left"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#070911]/60 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(7,9,17,0.2)_0%,rgba(7,9,17,0.35)_28%,rgba(7,9,17,0.6)_48%,rgba(7,9,17,0.82)_100%)]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,690px)] lg:gap-[40px]">
          <Reveal>
            <h2 className={`${h2Class} text-white`}>
              Something not working? Start with what you see.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              role="group"
              aria-label="Choose what you see"
              className="grid grid-cols-1 gap-[12px] sm:grid-cols-2"
            >
              {problems.map((item, idx) => {
                const isActive = idx === active;
                return (
                  <button
                    key={item.symptom}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    className={clsx(
                      "min-h-[64px] cursor-pointer rounded-[12px] border px-[18px] text-left text-[18px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      isActive
                        ? "border-white bg-white text-[#171334]"
                        : "border-white/50 bg-[#0a1030]/80 text-white hover:bg-[#1a2150]",
                    )}
                  >
                    {item.symptom}
                  </button>
                );
              })}
            </div>
            <div
              aria-live="polite"
              className="mt-[14px] rounded-[16px] bg-white px-6 py-[30px] sm:px-[34px]"
            >
              <p className="text-[16px] leading-[25px] text-[#56637a]">
                What it usually means
              </p>
              <h3 className="mt-[4px] text-[20px] font-semibold leading-[28px] text-[#171334]">
                {problem.meaning}
              </h3>
              <ol className="mt-[16px] flex list-decimal flex-col gap-[10px] pl-[22px] text-[16px] leading-[25px] text-[#171334]">
                {problem.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <p className="mt-[18px] border-t border-[#dcdaea] pt-[16px] text-[16px] leading-[25px] text-[#56637a]">
                Nobody from Talvrin needs your password, sign-in code or access
                key to help. Do not send them.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
