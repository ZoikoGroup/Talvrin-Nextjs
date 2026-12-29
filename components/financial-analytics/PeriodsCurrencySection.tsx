"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type CurrencyMode = "original" | "converted" | "dates-differ";

export default function PeriodsCurrencySection() {
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>("converted");

  return (
    <section className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            The same year can mean different months.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            So can the same amount in another currency. Periods, units and
            exchange rates are shown before any figures are put together.
          </p>
        </Reveal>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left Card: Period Overlap */}
          <Reveal className="overflow-hidden rounded-[16px] border border-[#e1e0ec] bg-white">
            <div className="relative h-[260px] w-full sm:h-[310px]">
              <Image
                src="/images/product/financial-analytics/periods-calendars-desk.webp"
                alt="Desk with monthly calendars, a watch and a laptop"
                fill
                sizes="(min-width: 1024px) 707px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[13.4px] px-[28px] pb-[28px] pt-[26px]">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  Two versions of “fiscal 2025”
                </h3>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative example
                </span>
              </div>

              {/* 15-month timeline (Jan 2025 -> Mar 2026) with 9-month overlap (Apr -> Dec = 60% middle) */}
              <div
                className="relative pt-[8.6px]"
                aria-label="Example Issuer A reports January to December 2025. Example Issuer B reports April 2025 to March 2026. Nine months overlap."
              >
                <div className="relative pb-[30px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[26px] left-[20%] right-[20%] top-0 bg-[#fff0d2]"
                  />

                  <div className="relative z-10 flex flex-col gap-[12px] py-[12px]">
                    <div className="w-[80%] rounded-[8px] bg-[#5a43ea] px-[14px] py-[8.5px]">
                      <p className="text-[15px] font-semibold leading-[1.55] text-white">
                        Issuer A: Jan to Dec 2025
                      </p>
                    </div>
                    <div className="pl-[20%]">
                      <div className="w-full rounded-[8px] bg-[#171334] px-[14px] py-[8.5px]">
                        <p className="text-[15px] font-semibold leading-[1.55] text-white">
                          Issuer B: Apr 2025 to Mar 2026
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[14.5px] leading-[1.5]">
                    <span className="text-[#56637a]">Jan 2025</span>
                    <span className="font-semibold text-[#7a4b00]">
                      9 months overlap
                    </span>
                    <span className="text-[#56637a]">Mar 2026</span>
                  </div>
                </div>
              </div>

              <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                When periods differ, you see the overlap and a warning. Quarterly
                or annual figures are never inferred without an approved method.
              </p>
            </div>
          </Reveal>

          {/* Right Card: Currency Display */}
          <Reveal
            delay={0.08}
            className="flex flex-col gap-[18px] rounded-[16px] border border-[#e1e0ec] bg-white px-[28px] py-[26px]"
          >
            <div className="flex flex-col gap-[6px]">
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                Original first, converted second
              </h3>
              <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                The reported amount always stays visible.
              </p>
            </div>

            <div className="flex items-start">
              <div
                role="group"
                aria-label="Currency display"
                className="inline-flex flex-wrap items-center gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
              >
                {(
                  [
                    { id: "original", label: "Original" },
                    { id: "converted", label: "Converted" },
                    { id: "dates-differ", label: "Dates differ" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCurrencyMode(tab.id)}
                    className={clsx(
                      "min-h-[40px] rounded-[7px] px-[16px] text-[15px] font-semibold transition-all",
                      currencyMode === tab.id
                        ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                        : "text-[#3c4a60] hover:text-[#171334]"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[12px] bg-[#f3f1ff] px-[20px] py-[18px]">
              <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                Reported, Example Issuer A, FY2025 revenue
              </p>
              <p className="text-[38px] font-bold leading-[45.6px] text-[#171334]">
                USD 418.5m
              </p>
              <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                Nominal, not adjusted for inflation
              </p>
            </div>

            {currencyMode === "original" && (
              <div className="rounded-[12px] border border-[#e8e7f1] px-[18px] py-[16px]">
                <p className="text-[15px] font-semibold text-[#171334]">
                  No currency conversion applied
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.5] text-[#46566d]">
                  Viewing the figure exactly as reported in the primary filing.
                  Switch to Converted to display a translated figure alongside
                  its exchange-rate metadata.
                </p>
              </div>
            )}

            {currencyMode === "converted" && (
              <div>
                <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                  Converted for display
                </p>
                <p className="text-[38px] font-bold leading-[45.6px] text-[#4a35d0]">
                  EUR 385.0m
                </p>
                <dl className="mt-[12px]">
                  {[
                    { label: "Rate", value: "1 USD = 0.9200 EUR" },
                    { label: "Rate date", value: "Dec 31, 2025" },
                    { label: "Provider", value: "Example rate provider" },
                    {
                      label: "Method",
                      value: "Period-end rate, rounded to 0.1m",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-[14px] border-t border-[#e8e7f1] py-[10px]"
                    >
                      <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                        {item.label}
                      </dt>
                      <dd className="flex-1 text-[15px] font-semibold leading-[1.45] text-[#171334]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {currencyMode === "dates-differ" && (
              <div>
                <div className="mb-[12px] rounded-[10px] bg-[#fff0d2] px-[14px] py-[10px] text-[14px] font-semibold leading-[1.45] text-[#7a4b00]">
                  Rate date (Mar 12, 2026) differs from period end (Dec 31,
                  2025).
                </div>
                <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                  Converted using publication-date rate
                </p>
                <p className="text-[38px] font-bold leading-[45.6px] text-[#4a35d0]">
                  EUR 380.8m
                </p>
                <dl className="mt-[12px]">
                  {[
                    { label: "Rate", value: "1 USD = 0.9100 EUR" },
                    { label: "Rate date", value: "Mar 12, 2026 (publication)" },
                    { label: "Provider", value: "Example rate provider" },
                    {
                      label: "Method",
                      value: "Spot on publication date, rounded to 0.1m",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-[14px] border-t border-[#e8e7f1] py-[10px]"
                    >
                      <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                        {item.label}
                      </dt>
                      <dd className="flex-1 text-[15px] font-semibold leading-[1.45] text-[#171334]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
              Synthetic values. Not an official or certified exchange rate.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
