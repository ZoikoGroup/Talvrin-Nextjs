"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const JOB_CARDS = [
  {
    title: "Discover a question",
    description: "Browse by topic and see what has been studied, by whom and when.",
    cta: "Browse topics →",
    href: "#topics",
    image: `${IMAGE_DIR}/job-discover.webp`,
    alt: "Researcher typing a query on a laptop",
  },
  {
    title: "Verify an assertion",
    description: "Take one sentence and check the document it rests on.",
    cta: "Check a source →",
    href: "#record",
    image: `${IMAGE_DIR}/job-verify.webp`,
    alt: "Researcher examining technical documents on a display",
  },
  {
    title: "Compare contexts",
    description: "Put two markets side by side, once you know they can be compared.",
    cta: "Compare markets →",
    href: "#compare",
    image: `${IMAGE_DIR}/job-compare.webp`,
    alt: "Two researchers comparing market data side by side",
  },
];

const ROLES = [
  {
    id: "analyst",
    label: "Analyst",
    quote: "“Can I trace this claim to its source?”",
    detail:
      "Start with the claim. Follow each citation to the document, the page and the date behind it.",
    cta: "Open an example record →",
    href: "#record",
  },
  {
    id: "academic",
    label: "Academic",
    quote: "“Which version of the series did the paper cite?”",
    detail:
      "Separate original releases from revised tables and commentary, with both publication and retrieval timestamps kept intact.",
    cta: "Open an example record →",
    href: "#record",
  },
  {
    id: "journalist",
    label: "Journalist",
    quote: "“Does the underlying data match the headline?”",
    detail:
      "Check the primary release, read what the headline left out, and state clearly what the record actually supports.",
    cta: "Open an example record →",
    href: "#record",
  },
  {
    id: "policy",
    label: "Policy researcher",
    quote: "“Are these two jurisdictions using the same definition?”",
    detail:
      "Inspect sample periods, inclusions, exclusions and revision history before putting two country figures side by side.",
    cta: "Open an example record →",
    href: "#compare",
  },
];

export default function JobsAndRolesSection() {
  const [selectedRole, setSelectedRole] = useState(ROLES[0].id);
  const current = ROLES.find((r) => r.id === selectedRole) ?? ROLES[0];

  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Three jobs, one habit:
              <br />
              check the source.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Most research starts with one of these. Pick the one that sounds like your day.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {JOB_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.06 * idx}>
              <a
                href={card.href}
                className="group relative flex min-h-[380px] sm:min-h-[400px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-7 py-6"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
                />
                <div className="relative z-10">
                  <h3 className="text-[24px] sm:text-[26px] font-bold leading-[1.2] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[15.5px] leading-[1.55] text-[#e3e2f3]">
                    {card.description}
                  </p>
                  <p className="mt-3 text-[15.5px] font-semibold leading-[1.55] text-white transition-transform duration-200 group-hover:translate-x-1">
                    {card.cta}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-7 overflow-hidden rounded-[16px] bg-[#f6f5fb]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative min-h-[300px] lg:min-h-[430px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/role-researcher.webp`}
                alt="Researchers reviewing documents together on a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 lg:px-11 lg:py-12">
              <p className="text-[19px] font-bold leading-[1.4] text-[#171334]">
                What kind of researcher are you?
              </p>

              <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Researcher role">
                {ROLES.map((role) => {
                  const active = role.id === current.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedRole(role.id)}
                      className={`min-h-[36px] rounded-[8px] px-3.5 py-1.5 text-[15px] font-semibold transition-colors ${
                        active
                          ? "border border-[#5a43ea] bg-[#5a43ea] text-white"
                          : "border border-[#d9d6ea] bg-white text-[#232744] hover:border-[#b7b1dc]"
                      }`}
                    >
                      {role.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-6 text-[24px] font-bold leading-[1.25] tracking-[-0.3px] text-[#171334] sm:text-[26px]">
                {current.quote}
              </p>
              <p className="mt-2.5 max-w-[560px] text-[16px] sm:text-[17px] leading-[1.6] text-[#46566d]">
                {current.detail}
              </p>

              <div className="mt-5">
                <a
                  href={current.href}
                  className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                >
                  {current.cta}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
