"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface PairDefinition {
  id: string;
  label: string;
  publishedRate: number;
  baseCode: string;
  baseName: string;
  baseSymbol: string;
  baseGradient: string;
  baseSymbolColor: string;
  quoteCode: string;
  quoteName: string;
  quoteSymbol: string;
  quoteGradient: string;
  quoteSymbolColor: string;
  decimals: number;
}

const EURO_GRADIENT =
  "radial-gradient(circle at 32% 26%, #a99bff 0%, #8c7bff 21%, #6f5bff 42%, #5744df 62%, #3f2cbf 82%)";
const USD_GRADIENT =
  "radial-gradient(circle at 32% 26%, #ffe9b8 0%, #fad17b 22.5%, #f8c45c 33.75%, #f5b83d 45%, #d79928 66.5%, #b97a12 88%)";
const GBP_GRADIENT =
  "radial-gradient(circle at 32% 26%, #5b5891 0%, #433f79 22.5%, #2a2560 45%, #1c1b4b 66.5%, #0d1036 88%)";
const JPY_GRADIENT =
  "radial-gradient(circle at 32% 26%, #ffffff 0%, #dcd5ff 48%, #a99bff 92%)";
const CHF_GRADIENT =
  "radial-gradient(circle at 32% 26%, #5b5891 0%, #433f79 22.5%, #2a2560 45%, #1c1b4b 66.5%, #0d1036 88%)";

const pairs: PairDefinition[] = [
  {
    id: "EUR/USD",
    label: "EUR/USD",
    publishedRate: 1.25,
    baseCode: "EUR",
    baseName: "euro",
    baseSymbol: "€",
    baseGradient: EURO_GRADIENT,
    baseSymbolColor: "text-white",
    quoteCode: "USD",
    quoteName: "U.S. dollar",
    quoteSymbol: "$",
    quoteGradient: USD_GRADIENT,
    quoteSymbolColor: "text-[#3d2500]",
    decimals: 4,
  },
  {
    id: "GBP/USD",
    label: "GBP/USD",
    publishedRate: 1.32,
    baseCode: "GBP",
    baseName: "pound sterling",
    baseSymbol: "£",
    baseGradient: GBP_GRADIENT,
    baseSymbolColor: "text-white",
    quoteCode: "USD",
    quoteName: "U.S. dollar",
    quoteSymbol: "$",
    quoteGradient: USD_GRADIENT,
    quoteSymbolColor: "text-[#3d2500]",
    decimals: 4,
  },
  {
    id: "USD/JPY",
    label: "USD/JPY",
    publishedRate: 125.0,
    baseCode: "USD",
    baseName: "U.S. dollar",
    baseSymbol: "$",
    baseGradient: USD_GRADIENT,
    baseSymbolColor: "text-[#3d2500]",
    quoteCode: "JPY",
    quoteName: "Japanese yen",
    quoteSymbol: "¥",
    quoteGradient: JPY_GRADIENT,
    quoteSymbolColor: "text-[#3f2cbf]",
    decimals: 2,
  },
  {
    id: "USD/CHF",
    label: "USD/CHF",
    publishedRate: 0.91,
    baseCode: "USD",
    baseName: "U.S. dollar",
    baseSymbol: "$",
    baseGradient: USD_GRADIENT,
    baseSymbolColor: "text-[#3d2500]",
    quoteCode: "CHF",
    quoteName: "Swiss franc",
    quoteSymbol: "Fr",
    quoteGradient: CHF_GRADIENT,
    quoteSymbolColor: "text-white",
    decimals: 4,
  },
];

export default function PairsSection() {
  const [selectedId, setSelectedId] = useState<string>("EUR/USD");
  const [flipped, setFlipped] = useState<boolean>(false);

  const pair = pairs.find((p) => p.id === selectedId) ?? pairs[0];

  const publishedFormatted = pair.publishedRate.toFixed(pair.decimals);
  const displayDecimals = flipped && pair.quoteCode === "JPY" ? 6 : 4;
  const activeRate = flipped ? 1 / pair.publishedRate : pair.publishedRate;
  const activeRateFormatted = activeRate.toFixed(
    flipped ? displayDecimals : pair.decimals,
  );

  const leftCode = flipped ? pair.quoteCode : pair.baseCode;
  const leftName = flipped ? pair.quoteName : pair.baseName;
  const leftSymbol = flipped ? pair.quoteSymbol : pair.baseSymbol;
  const leftGradient = flipped ? pair.quoteGradient : pair.baseGradient;
  const leftSymbolColor = flipped
    ? pair.quoteSymbolColor
    : pair.baseSymbolColor;

  const rightCode = flipped ? pair.baseCode : pair.quoteCode;
  const rightName = flipped ? pair.baseName : pair.quoteName;
  const rightSymbol = flipped ? pair.baseSymbol : pair.quoteSymbol;
  const rightGradient = flipped ? pair.baseGradient : pair.quoteGradient;
  const rightSymbolColor = flipped
    ? pair.baseSymbolColor
    : pair.quoteSymbolColor;

  return (
    <section id="pairs" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Which currency comes first changes the answer.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            The first currency is the base: one unit of it. The second is the
            quote: what that unit is worth. Flip the pair and see.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-[44px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#e1e0ec] bg-white shadow-[0px_24px_60px_0px_rgba(23,19,52,0.12)] lg:grid-cols-[minmax(0,8fr)_minmax(0,5fr)]">
            <div className="flex flex-col gap-[40px] px-6 pb-[34px] pt-[28px] sm:px-[32px]">
              <div className="flex flex-wrap items-center justify-between gap-[14px]">
                <div
                  role="tablist"
                  aria-label="Example pair"
                  className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
                >
                  {pairs.map((item) => {
                    const isActive = item.id === selectedId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => {
                          setSelectedId(item.id);
                          setFlipped(false);
                        }}
                        className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                          isActive
                            ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                            : "text-[#3c4a60] hover:text-[#171334]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative rates
                </span>
              </div>

              <div className="flex flex-col gap-[34px]">
                <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-[20px]">
                  <div className="flex flex-1 flex-col items-center gap-[16px]">
                    <div
                      className="relative flex size-[150px] items-center justify-center rounded-full shadow-[0px_21px_45px_0px_rgba(10,16,48,0.35)]"
                      style={{ background: leftGradient }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_0px_0px_6.75px_rgba(255,255,255,0.28),inset_0px_0px_0px_12.75px_rgba(23,19,52,0.22)]"
                      />
                      <span
                        className={`relative font-bold leading-none ${
                          leftSymbol.length > 1 ? "text-[54px]" : "text-[75px]"
                        } ${leftSymbolColor}`}
                      >
                        {leftSymbol}
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <p className="text-[32px] font-bold leading-[1.15] text-[#171334]">
                        1 {leftCode}
                      </p>
                      <p className="text-[16px] leading-[24.8px] text-[#56637a]">
                        Base: {leftName}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="text-[48px] font-bold leading-none text-[#5a43ea]"
                  >
                    =
                  </span>

                  <div className="flex flex-1 flex-col items-center gap-[16px]">
                    <div
                      className="relative flex size-[150px] items-center justify-center rounded-full shadow-[0px_21px_45px_0px_rgba(10,16,48,0.35)]"
                      style={{ background: rightGradient }}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_0px_0px_6.75px_rgba(255,255,255,0.28),inset_0px_0px_0px_12.75px_rgba(23,19,52,0.22)]"
                      />
                      <span
                        className={`relative font-bold leading-none ${
                          rightSymbol.length > 1 ? "text-[54px]" : "text-[75px]"
                        } ${rightSymbolColor}`}
                      >
                        {rightSymbol}
                      </span>
                    </div>
                    <div className="flex flex-col items-center">
                      <p className="text-[32px] font-bold leading-[1.15] text-[#171334]">
                        {activeRateFormatted} {rightCode}
                      </p>
                      <p className="text-[16px] leading-[24.8px] text-[#56637a]">
                        Quote: {rightName}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setFlipped((prev) => !prev)}
                    className="inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-[9px] rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
                  >
                    <Image
                      src="/images/markets/currencies-fx/icon-flip-pair.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="shrink-0"
                    />
                    <span>Flip the pair</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-[20px] bg-[#171334] px-[30px] py-[28px]">
              <div>
                <h3 className="text-[20px] font-bold leading-[26px] text-white">
                  What happened to the number
                </h3>

                <dl className="mt-[20px] flex flex-col gap-[18px]">
                  <div>
                    <dt className="text-[16px] leading-[24.8px] text-[#c3c1e0]">
                      As published
                    </dt>
                    <dd className="text-[21px] font-bold leading-[1.55] text-white">
                      {pair.label} {publishedFormatted}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[16px] leading-[24.8px] text-[#c3c1e0]">
                      What you are viewing
                    </dt>
                    <dd className="text-[18px] font-semibold leading-[1.55] text-white">
                      {flipped
                        ? `Flipped view (${leftCode}/${rightCode})`
                        : "The published direction"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[16px] leading-[24.8px] text-[#c3c1e0]">
                      Calculation
                    </dt>
                    <dd className="text-[18px] font-semibold leading-[1.55] text-white">
                      {flipped
                        ? `1 ÷ ${publishedFormatted} = ${activeRateFormatted}`
                        : "None. Shown as published."}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[16px] leading-[24.8px] text-[#c3c1e0]">
                      Rounding
                    </dt>
                    <dd className="text-[18px] font-semibold leading-[1.55] text-white">
                      {flipped
                        ? `${displayDecimals} decimal places`
                        : `${pair.decimals} decimal places`}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="border-t border-[#45417a] pt-[20px] text-[16px] leading-[24.8px] text-[#dddcf0]">
                The published rate is always kept. A flipped rate is worked out
                from it and labeled as such.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
