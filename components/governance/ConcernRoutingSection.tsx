"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const CONCERNS = [
  {
    id: "public-fact",
    label: "A public fact",
    heading: "Something we stated is wrong",
    body: "A name, a date or a description on this website.",
    include: "the page, the sentence and what it should say",
    cta: "Contact →",
    href: "/company/contact",
  },
  {
    id: "evidence",
    label: "Research evidence",
    body: "A cited document looks misread, superseded or missing important scope.",
    heading: "Question a cited source or figure",
    include: "the record title, citation number and link to the primary release",
    cta: "Report a problem →",
    href: "/support/report-a-problem",
  },
  {
    id: "personal-data",
    label: "Personal data",
    heading: "Ask about your personal information",
    body: "Questions about collection, retention, correction or deletion rights.",
    include: "which privacy right or notice your request relates to",
    cta: "Go to Privacy →",
    href: "/trust/privacy",
  },
  {
    id: "security",
    label: "Security",
    heading: "Report a vulnerability or suspicious activity",
    body: "A technical weakness, unauthorized exposure or suspected phishing.",
    include: "steps to reproduce or affected endpoint without public disclosure",
    cta: "Security Contact →",
    href: "/security-contact",
  },
  {
    id: "service",
    label: "A service problem",
    heading: "Check or report an operational disruption",
    body: "A page failing to load, degraded access or missing scheduled update.",
    include: "the page route, timestamp and what appeared on screen",
    cta: "Service Status →",
    href: "/support/system-status",
  },
  {
    id: "legal",
    label: "Legal question",
    heading: "Inquire about terms, permissions or disclosures",
    body: "Licensing scope, redistribution permissions or formal compliance notices.",
    include: "the specific document name and clause you are asking about",
    cta: "Legal & Policies →",
    href: "/company/legal",
  },
];

export default function ConcernRoutingSection() {
  const [selectedId, setSelectedId] = useState("public-fact");
  const current = CONCERNS.find((item) => item.id === selectedId) ?? CONCERNS[0];

  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Think something is wrong?
            <br />
            Tell the right people.
          </h2>
          <p className="mt-4 max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            Choose what it is about. Each kind of concern has its own place.
          </p>

          <div
            className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3"
            role="tablist"
            aria-label="Type of concern"
          >
            {CONCERNS.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex min-h-[66px] items-center rounded-[12px] border px-3.5 py-4 text-left text-[16px] font-semibold leading-[1.3] transition-colors ${
                    active
                      ? "border-[#5a43ea] bg-[#5a43ea] text-white"
                      : "border-[#c9c4e6] bg-white text-[#171334] hover:border-[#8c81cf]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-[16px] bg-[#f6f5fb] px-7 pb-7 pt-7 sm:px-[34px]">
            <h3 className="text-[24px] font-bold leading-[1.3] text-[#171334]">
              {current.heading}
            </h3>
            <p className="mt-1.5 text-[17px] leading-[1.55] text-[#46566d]">{current.body}</p>
            <p className="mt-3 text-[16px] leading-[1.55] text-[#171334]">
              <strong className="font-bold">Helpful to include:</strong> {current.include}
            </p>
            <div className="mt-2">
              <Link
                href={current.href}
                className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
              >
                {current.cta}
              </Link>
            </div>
          </div>

          <p className="mt-4 text-[16px] leading-[1.55] text-[#46566d]">
            Leave out passwords, account numbers and details of your investments. Contact addresses,
            reply times and rules on anonymity have not been confirmed, so we do not promise any.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-[420px] sm:h-[520px] lg:h-[623px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/wrong-concern-side.webp`}
              alt="Reviewer verifying reported corrections at a desk"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
