"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface ConversionMode {
  id: "usd" | "eur" | "sat";
  label: string;
  headline: string;
  subtitle: string;
  rows: Array<{
    date: string;
    usdPrice: string;
    fxRate: string;
    eurPrice: string;
  }>;
  takeaway: string;
}

const modes: ConversionMode[] = [
  {
    id: "usd",
    label: "In dollars",
    headline: "+2.00%",
    subtitle: "Example Asset in U.S. dollars, June 5 to 12, 2026",
    rows: [
      {
        date: "Fri, Jun 5",
        usdPrice: "100.00 USD",
        fxRate: "1.2500",
        eurPrice: "80.00 EUR",
      },
      {
        date: "Fri, Jun 12",
        usdPrice: "102.00 USD",
        fxRate: "1.3000",
        eurPrice: "78.46 EUR",
      },
    ],
    takeaway: "The asset rose from 100.00 to 102.00 dollars.",
  },
  {
    id: "eur",
    label: "In euros",
    headline: "−1.92%",
    subtitle: "Example Asset in euros, June 5 to 12, 2026",
    rows: [
      {
        date: "Fri, Jun 5",
        usdPrice: "100.00 USD",
        fxRate: "1.2500",
        eurPrice: "80.00 EUR",
      },
      {
        date: "Fri, Jun 12",
        usdPrice: "102.00 USD",
        fxRate: "1.3000",
        eurPrice: "78.46 EUR",
      },
    ],
    takeaway:
      "The same asset fell from 80.00 to 78.46 euros because the euro rose faster against the dollar.",
  },
  {
    id: "sat",
    label: "On a Saturday",
    headline: "Withheld",
    subtitle: "Sat, Jun 6, 2026 — No FX reference rate published",
    rows: [
      {
        date: "Sat, Jun 6",
        usdPrice: "101.20 USD",
        fxRate: "No fixing",
        eurPrice: "Not converted",
      },
    ],
    takeaway:
      "FX reference rates are not published on Saturdays, so a synthetic weekend conversion is never fabricated.",
  },
];

export default function ConversionSection() {
  const [activeMode, setActiveMode] = useState<ConversionMode["id"]>("usd");
  const current = modes.find((m) => m.id === activeMode) ?? modes[0];

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <Reveal className="flex flex-col items-start">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Up in dollars, down in euros.
            </h2>

            <p className="max-w-[640px] pt-[16px] text-[19px] leading-[1.5] text-[#46566d]">
              The currency you measure in can reverse the story. A conversion is
              only shown when both the asset price and the exchange rate exist
              for the same date.
            </p>

            <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[12px] pt-[28px]">
              <div
                role="tablist"
                aria-label="How to measure"
                className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
              >
                {modes.map((item) => {
                  const isActive = item.id === activeMode;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMode(item.id)}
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
                Illustrative
              </span>
            </div>

            <div className="w-full pt-[28px]">
              <p className="text-5xl font-bold leading-[1.05] text-[#171334] sm:text-[68px]">
                {current.headline}
              </p>
              <p className="pt-[2px] text-[18px] leading-[27.89px] text-[#56637a]">
                {current.subtitle}
              </p>

              <div className="mt-[26px] border-b border-[#dcdaea]">
                {current.rows.map((row) => (
                  <div
                    key={row.date}
                    className="grid grid-cols-1 gap-4 border-t border-[#dcdaea] py-[16px] sm:grid-cols-3 sm:gap-[28px]"
                  >
                    <div>
                      <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                        {row.date}
                      </span>
                      <span className="text-[20px] font-bold leading-[1.55] text-[#171334]">
                        {row.usdPrice}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                        Dollars per euro
                      </span>
                      <span className="text-[20px] font-bold leading-[1.55] text-[#171334]">
                        {row.fxRate}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                        In euros
                      </span>
                      <span className="text-[20px] font-bold leading-[1.55] text-[#171334]">
                        {row.eurPrice}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="pt-[16px] text-[16px] leading-[24.8px] text-[#171334]">
                {current.takeaway}
              </p>
            </div>

            <div className="mt-[18px] flex flex-col items-start">
              <Link
                href="/markets/currencies-fx"
                className="inline-flex min-h-[44px] items-center text-[16px] font-semibold leading-[1.55] text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
              >
                See how exchange rates are sourced →
              </Link>
              <Link
                href="/markets/global-markets"
                className="inline-flex min-h-[44px] items-center text-[16px] font-semibold leading-[1.55] text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
              >
                Explore cross-market research →
              </Link>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative h-[400px] w-full overflow-hidden rounded-[16px] bg-[#171334] lg:h-[560px]"
          >
            <Image
              src="/images/markets/digital-assets/conversion-cash-coins.webp"
              alt="Hands holding U.S. dollar notes and gold cryptocurrency coins beside a laptop"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
