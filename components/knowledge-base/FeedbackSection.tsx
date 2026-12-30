"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  h2Class,
  SegmentedControl,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

type Answer = "yes" | "no" | "";
type Reason = "unclear" | "wrong" | "missing" | "";

const answers = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

const reasons = [
  { value: "unclear", label: "Hard to follow" },
  { value: "wrong", label: "Something is wrong" },
  { value: "missing", label: "Something is missing" },
] as const;

/** Demo only: the choices stay in this component and are never sent. */
export default function FeedbackSection() {
  const [answer, setAnswer] = useState<Answer>("");
  const [reason, setReason] = useState<Reason>("");

  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#f6f5fb] lg:grid-cols-[517fr_723fr]">
          <div className="relative h-[280px] lg:h-auto lg:min-h-[447px]">
            <Image
              src={`${IMAGE_DIR}/feedback-reading-document.webp`}
              alt="Person in glasses reading a printed document at a desk"
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col items-start px-6 py-[44px] sm:px-[48px]">
            <h2 className={`${h2Class} text-[#171334]`}>Did a guide help?</h2>
            <p className="mb-[20px] mt-[14px] text-[19px] leading-[1.5] text-[#46566d]">
              This is how the question at the end of a guide would work. Try it.
              Nothing is sent.
            </p>
            <SegmentedControl<Answer>
              label="Did this guide help?"
              options={answers}
              value={answer}
              onChange={(value) => {
                setAnswer(value);
                setReason("");
              }}
            />
            <div
              aria-live="polite"
              className="mt-[18px] min-h-[92px] text-[16px] leading-[25px] text-[#56637a]"
            >
              {answer === "" && (
                <p>A “no” would ask for a reason, never for account details.</p>
              )}
              {answer === "yes" && (
                <p>Good to know. That would be the only question.</p>
              )}
              {answer === "no" && (
                <>
                  <p className="mb-[8px]">
                    {reason
                      ? "Thank you. An editor would look at that part of the guide."
                      : "What got in the way?"}
                  </p>
                  <SegmentedControl<Reason>
                    label="What got in the way?"
                    options={reasons}
                    value={reason}
                    onChange={setReason}
                  />
                </>
              )}
            </div>
            <div className="mt-auto pt-[14px]">
              <Badge tone="outline">Feedback not yet enabled</Badge>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
