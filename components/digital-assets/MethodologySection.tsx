"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface SupplyOption {
  id: "circulating" | "total" | "maximum";
  label: string;
  supplyText: string;
  widthPercent: number;
  equation: string;
  marketCap: string;
  explanation: string;
}

const supplyOptions: SupplyOption[] = [
  {
    id: "circulating",
    label: "Circulating",
    supplyText: "60 million",
    widthPercent: 60,
    equation: "10.00 USD × 60 million =",
    marketCap: "$600 million",
    explanation:
      "Units that are thought to be free to trade. This is an estimate, and sources can disagree.",
  },
  {
    id: "total",
    label: "Total",
    supplyText: "80 million",
    widthPercent: 80,
    equation: "10.00 USD × 80 million =",
    marketCap: "$800 million",
    explanation:
      "All minted units still in existence, including locked or treasury balances not currently circulating.",
  },
  {
    id: "maximum",
    label: "Maximum",
    supplyText: "100 million",
    widthPercent: 100,
    equation: "10.00 USD × 100 million =",
    marketCap: "$1 billion",
    explanation:
      "Often shown as fully diluted valuation: price multiplied by the highest supply limit defined by the protocol.",
  },
];

const glossaryItems = [
  {
    term: "Price",
    definition:
      "Always shown with its quote currency, such as USD, and the time it was observed.",
  },
  {
    term: "Stablecoin price",
    definition:
      "The price actually traded, not the target. If the target is 1.00 and trades happen at 0.98, we show 0.98.",
  },
  {
    term: "Volume",
    definition:
      "Counted only from venues that passed review, with the venue list beside it.",
  },
  {
    term: "Missing data",
    definition:
      "Left blank. Never filled with zero, an average or yesterday’s value.",
  },
  {
    term: "Renamed or delisted assets",
    definition:
      "Kept under the same identity record, so past research still points to the right asset.",
  },
  {
    term: "Revisions",
    definition:
      "A corrected value gets a new version. The earlier one stays visible with its date.",
  },
];

export default function MethodologySection() {
  const [selectedId, setSelectedId] =
    useState<SupplyOption["id"]>("circulating");

  const active =
    supplyOptions.find((item) => item.id === selectedId) ?? supplyOptions[0];

  return (
    <section id="methodology" className="bg-[#f6f5fb] pb-[96px] pt-[12px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <Reveal className="flex flex-col items-start gap-[10px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              One asset. Three
              <br />
              market caps.
            </h2>

            <p className="max-w-[640px] pt-[6px] text-[19px] leading-[1.5] text-[#46566d]">
              Market cap is price times supply, but there is more than one way
              to count supply. The figure means little until you know which was
              used.
            </p>

            <div className="pt-[16px]">
              <p className="text-[21px] font-semibold leading-[1.55] text-[#171334]">
                {active.equation}
              </p>
              <p className="text-4xl font-bold leading-[1.15] text-[#171334] sm:text-[60px]">
                {active.marketCap}
              </p>
            </div>

            <p className="max-w-[460px] text-[16px] leading-[24.8px] text-[#46566d]">
              {active.explanation}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-[14px]">
            <p className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
              Choose which supply to count
            </p>

            <div
              role="radiogroup"
              aria-label="Supply measure"
              className="flex flex-col gap-[6px]"
            >
              {supplyOptions.map((option) => {
                const isSelected = option.id === selectedId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(option.id)}
                    className={`flex min-h-[60px] w-full cursor-pointer items-center gap-[16px] rounded-[10px] px-[12px] py-[15px] text-left transition-colors ${
                      isSelected ? "bg-[#f3f1ff]" : "hover:bg-white/60"
                    }`}
                  >
                    <b className="w-[100px] shrink-0 text-[16px] font-bold leading-[1.55] text-[#171334] sm:w-[118px]">
                      {option.label}
                    </b>
                    <span className="relative h-[30px] flex-1 overflow-hidden rounded-[4px] bg-[#eceaf6]">
                      <span
                        style={{ width: `${option.widthPercent}%` }}
                        className={`block h-full rounded-[4px] transition-colors ${
                          isSelected ? "bg-[#5a43ea]" : "bg-[#b9aeff]"
                        }`}
                      />
                    </span>
                    <span className="w-[92px] shrink-0 text-right text-[16px] leading-[24.8px] text-[#171334]">
                      {option.supplyText}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="flex flex-wrap items-center gap-2 pt-[2px] text-[16px] leading-[24.8px] text-[#56637a]">
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative
              </span>
              <span>A made-up asset with supply in millions of units.</span>
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <dl className="mt-[48px] grid grid-cols-1 gap-x-[44px] gap-y-[34px] border-t border-[#dcdaea] pt-[44px] sm:grid-cols-2 lg:grid-cols-3">
            {glossaryItems.map((item) => (
              <div key={item.term} className="flex flex-col gap-[5.4px]">
                <dt className="text-[19px] font-bold leading-[1.55] text-[#171334]">
                  {item.term}
                </dt>
                <dd className="text-[16px] leading-[24.8px] text-[#46566d]">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-[24px]">
            <Link
              href="/research/talvrin-methodology"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold leading-[1.55] text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              Read the research methodology →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
