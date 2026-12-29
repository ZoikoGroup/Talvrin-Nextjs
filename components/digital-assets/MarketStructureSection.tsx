"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface VenueRow {
  name: string;
  reviewLabel: string;
  passed: boolean;
  price: string;
  priceLeftPercent: number;
  priceLabelOffsetPx: number;
  volume: number;
  volumeBarWidthPx: number;
}

const venues: VenueRow[] = [
  {
    name: "Venue A",
    reviewLabel: "Passed review",
    passed: true,
    price: "100.20",
    priceLeftPercent: 3.03,
    priceLabelOffsetPx: 43,
    volume: 40,
    volumeBarWidthPx: 130,
  },
  {
    name: "Venue B",
    reviewLabel: "Passed review",
    passed: true,
    price: "100.50",
    priceLeftPercent: 7.57,
    priceLabelOffsetPx: 66,
    volume: 35,
    volumeBarWidthPx: 114,
  },
  {
    name: "Venue C",
    reviewLabel: "Passed review",
    passed: true,
    price: "101.10",
    priceLeftPercent: 16.67,
    priceLabelOffsetPx: 111,
    volume: 25,
    volumeBarWidthPx: 81,
  },
  {
    name: "Venue D",
    reviewLabel: "Failed review",
    passed: false,
    price: "104.00",
    priceLeftPercent: 60.6,
    priceLabelOffsetPx: 331,
    volume: 120,
    volumeBarWidthPx: 391,
  },
];

const glossary = [
  {
    term: "Venue",
    definition:
      "A place where the asset trades. Rules, users and data quality differ from one to the next.",
  },
  {
    term: "Liquidity",
    definition:
      "How much can trade before the price moves. A thin venue can show a price few people could get.",
  },
  {
    term: "Volume",
    definition:
      "How much traded. Figures reported by a venue can be inflated by trades with no real buyer.",
  },
  {
    term: "Price formation",
    definition:
      "How trades on separate venues pull toward each other. It takes time and can break down under stress.",
  },
];

export default function MarketStructureSection() {
  const [scope, setScope] = useState<"all" | "reviewed">("all");

  const combinedPrice = scope === "all" ? "102.42 USD" : "100.53 USD";
  const countedVolume = scope === "all" ? "220 EXA" : "100 EXA";

  return (
    <section
      id="market-structure"
      className="relative overflow-hidden bg-[#0a1030] py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[440px] w-full lg:left-[36%]"
      >
        <Image
          src="/images/markets/digital-assets/market-structure-lights.webp"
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
            "linear-gradient(180deg, rgba(10, 16, 48, 0.1) 0%, rgba(10, 16, 48, 0.15) 18%, #0a1030 36%), linear-gradient(90deg, #0a1030 36%, rgba(10, 16, 48, 0.55) 58%, rgba(10, 16, 48, 0.12) 85%)",
        }}
      />

      <Container className="relative">
        <Reveal className="flex max-w-[600px] flex-col gap-[18px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            There is no single
            <br />
            market price.
          </h2>
          <p className="max-w-[540px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            The same asset trades on many venues at once. Which venues you count
            changes both the price and the volume.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-[52px] flex flex-wrap items-end justify-between gap-6"
        >
          <div className="flex flex-wrap items-start gap-x-[56px] gap-y-4">
            <div>
              <p className="text-[16px] leading-[24.8px] text-[#d5d8ec]">
                Combined price
              </p>
              <p className="text-4xl font-bold leading-[1.1] text-white sm:text-[52px]">
                {combinedPrice}
              </p>
            </div>
            <div>
              <p className="text-[16px] leading-[24.8px] text-[#d5d8ec]">
                Counted volume
              </p>
              <p className="text-4xl font-bold leading-[1.1] text-white sm:text-[52px]">
                {countedVolume}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[14px]">
            <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
              Illustrative venues
            </span>

            <div
              role="tablist"
              aria-label="Venues to count"
              className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={scope === "all"}
                onClick={() => setScope("all")}
                className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                  scope === "all"
                    ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                    : "text-[#3c4a60] hover:text-[#171334]"
                }`}
              >
                Every venue
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scope === "reviewed"}
                onClick={() => setScope("reviewed")}
                className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                  scope === "reviewed"
                    ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                    : "text-[#3c4a60] hover:text-[#171334]"
                }`}
              >
                Reviewed venues only
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-[34px] overflow-x-auto pb-2">
          <div className="min-w-[820px]">
            <div className="grid grid-cols-[150px_1fr_1fr] items-center gap-[44px] pb-[10px]">
              <span className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                Venue
              </span>
              <span className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                Price of one EXA, in dollars
              </span>
              <span className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                Volume in 24 hours, in EXA
              </span>
            </div>

            <ul>
              {venues.map((venue) => {
                const excluded = scope === "reviewed" && !venue.passed;
                return (
                  <li
                    key={venue.name}
                    className={`grid grid-cols-[150px_1fr_1fr] items-center gap-[44px] border-t border-[#2b3160] py-[16px] transition-opacity ${
                      excluded ? "opacity-35" : "opacity-100"
                    }`}
                  >
                    <div>
                      <p className="text-[18px] font-bold leading-[1.55] text-white">
                        {venue.name}
                      </p>
                      <p className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                        {excluded ? "Excluded (failed review)" : venue.reviewLabel}
                      </p>
                    </div>

                    <div className="relative h-[34px]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-[16px] h-[2px] bg-[#3c4379]"
                      />
                      <span
                        aria-hidden="true"
                        style={{ left: `${venue.priceLeftPercent}%` }}
                        className={`absolute top-[8px] size-[18px] rounded-full ${
                          venue.passed ? "bg-[#a99bff]" : "bg-[#f5b83d]"
                        }`}
                      />
                      <b
                        style={{ left: `${venue.priceLabelOffsetPx}px` }}
                        className="absolute top-[4px] bg-[#0a1030] px-[6px] text-[16px] font-bold leading-[1.55] text-white"
                      >
                        {venue.price}
                      </b>
                    </div>

                    <div className="flex items-center gap-[14px]">
                      <span
                        style={{
                          width: `${Math.min(100, (venue.volume / 135) * 100)}%`,
                        }}
                        className={`block h-[18px] rounded-r-[4px] ${
                          venue.passed ? "bg-[#a99bff]" : "bg-[#f5b83d]"
                        }`}
                      />
                      <b className="shrink-0 text-[16px] font-bold leading-[1.55] text-white">
                        {venue.volume}
                      </b>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-[24px] max-w-[860px] text-[18px] leading-[27.89px] text-white">
            {scope === "all"
              ? "Venue D reports more than half of all volume and pulls the combined price up. It failed review because its volume could not be verified."
              : "With Venue D excluded, only verified liquidity counts: 100 EXA across Venues A–C with a volume-weighted price of 100.53 USD."}
          </p>

          <dl className="mt-[52px] grid grid-cols-1 gap-[32px] sm:grid-cols-2 lg:grid-cols-4">
            {glossary.map((item) => (
              <div key={item.term} className="flex flex-col gap-[5px]">
                <dt className="text-[18px] font-bold leading-[1.55] text-white">
                  {item.term}
                </dt>
                <dd className="text-[16px] leading-[24.8px] text-[#d5d8ec]">
                  {item.definition}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-[32px] text-[16px] leading-[24.8px] text-[#d5d8ec]">
            Combined price is weighted by volume. Example snapshot: Jun 10,
            2026, 00:00 UTC.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
