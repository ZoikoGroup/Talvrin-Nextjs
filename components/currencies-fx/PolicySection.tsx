"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface PolicyScenario {
  id: "policy" | "inflation";
  tabLabel: string;
  beforeRate: string;
  beforeTime: string;
  eventTitle: string;
  eventTime: string;
  eventMeta: string;
  afterRate: string;
  afterTime: string;
  whatShows: string;
  whatDoesNotShow: string;
}

const scenarios: PolicyScenario[] = [
  {
    id: "policy",
    tabLabel: "Policy statement",
    beforeRate: "1.2470",
    beforeTime: "Jun 10, 12:15 UTC",
    eventTitle: "Example Central Bank A policy statement",
    eventTime: "Jun 10, 2026, 18:00 UTC",
    eventMeta: "Primary source, version 1",
    afterRate: "1.2485",
    afterTime: "Jun 11, 12:15 UTC",
    whatShows:
      "The next fixing was 0.0015 higher than the one before the statement.",
    whatDoesNotShow:
      "That the release caused the move. Other news, positions and market hours may also matter.",
  },
  {
    id: "inflation",
    tabLabel: "Inflation release",
    beforeRate: "1.2440",
    beforeTime: "Jun 5, 12:15 UTC",
    eventTitle: "Euro area harmonized consumer price index release",
    eventTime: "Jun 8, 2026, 09:00 UTC",
    eventMeta: "Statistical office release, flash estimate",
    afterRate: "1.2460",
    afterTime: "Jun 8, 12:15 UTC",
    whatShows:
      "The fixing three hours after the release was 0.0020 higher than the prior fixing.",
    whatDoesNotShow:
      "That CPI alone drove the change. Overnight flows and policy expectations coincided with the window.",
  },
];

export default function PolicySection() {
  const [activeTab, setActiveTab] = useState<"policy" | "inflation">("policy");
  const current =
    scenarios.find((s) => s.id === activeTab) ?? scenarios[0];

  return (
    <section
      id="policy"
      className="relative overflow-hidden bg-[#0a1030] py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[480px] w-full lg:left-[36%]"
      >
        <Image
          src="/images/markets/currencies-fx/policy-backdrop.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 16, 48, 0.1) 0%, rgba(10, 16, 48, 0.15) 23%, #0a1030 47%), linear-gradient(90deg, #0a1030 36%, rgba(10, 16, 48, 0.55) 58%, rgba(10, 16, 48, 0.12) 85%)",
        }}
      />

      <Container className="relative">
        <Reveal className="flex max-w-[560px] flex-col gap-[18px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            Close in time is not
            <br />
            the same as cause.
          </h2>
          <p className="max-w-[520px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            Central bank and economic releases sit beside the rates published
            around them. You see the order of events, and you decide what it
            means.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-[54px]">
          <div className="flex flex-col gap-[20px] rounded-[16px] bg-white px-6 pb-[30px] pt-[26px] sm:px-[30px]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Example release"
                className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
              >
                {scenarios.map((scenario) => {
                  const isActive = scenario.id === activeTab;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(scenario.id)}
                      className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                        isActive
                          ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                          : "text-[#3c4a60] hover:text-[#171334]"
                      }`}
                    >
                      {scenario.tabLabel}
                    </button>
                  );
                })}
              </div>

              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative events and rates
              </span>
            </div>

            <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-3">
              <div className="rounded-[14px] bg-[#f6f5fb] p-[22px]">
                <p className="text-[14.5px] font-semibold leading-[1.5] text-[#56637a]">
                  Fixing before
                </p>
                <p className="text-[40px] font-bold leading-[48px] text-[#171334]">
                  {current.beforeRate}
                </p>
                <p className="text-[16px] leading-[24.8px] text-[#56637a]">
                  {current.beforeTime}
                </p>
              </div>

              <div className="flex flex-col gap-[5px] rounded-[14px] bg-[#171334] p-[22px]">
                <p className="text-[14.5px] font-semibold leading-[1.5] text-[#cfc6ff]">
                  Released between them
                </p>
                <p className="text-[21px] font-bold leading-[27.3px] text-white">
                  {current.eventTitle}
                </p>
                <p className="text-[16px] leading-[24.8px] text-[#d5d8ec]">
                  {current.eventTime}
                  <br />
                  {current.eventMeta}
                </p>
              </div>

              <div className="rounded-[14px] bg-[#f6f5fb] p-[22px]">
                <p className="text-[14.5px] font-semibold leading-[1.5] text-[#56637a]">
                  Next fixing after
                </p>
                <p className="text-[40px] font-bold leading-[48px] text-[#171334]">
                  {current.afterRate}
                </p>
                <p className="text-[16px] leading-[24.8px] text-[#56637a]">
                  {current.afterTime}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[24px] pt-[2px] lg:grid-cols-2 lg:gap-[32px]">
              <div className="flex items-start gap-[14px]">
                <Image
                  src="/images/markets/currencies-fx/icon-check-circle-green.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                  className="mt-[2px] shrink-0"
                />
                <p className="text-[16px] leading-[24.8px] text-[#171334]">
                  <strong className="font-bold">What the record shows.</strong>{" "}
                  {current.whatShows}
                </p>
              </div>

              <div className="flex items-start gap-[14px]">
                <Image
                  src="/images/markets/currencies-fx/icon-x-circle-red.svg"
                  alt=""
                  width={26}
                  height={26}
                  unoptimized
                  className="mt-[2px] shrink-0"
                />
                <p className="text-[16px] leading-[24.8px] text-[#171334]">
                  <strong className="font-bold">What it does not show.</strong>{" "}
                  {current.whatDoesNotShow}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="mt-[18px] flex max-w-[900px] items-start gap-[18px]">
          <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[11px] bg-[#3a2bb0]">
            <Image
              src="/images/markets/currencies-fx/icon-ai-sparkles.svg"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="shrink-0"
            />
          </span>
          <p className="text-[16px] leading-[24.8px] text-[#e3e2f3]">
            <strong className="font-bold text-white">
              If an AI summary disagrees with the source, the source wins.
            </strong>{" "}
            AI-assisted text is labeled, kept apart from the data and never used
            as evidence for a rate.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
