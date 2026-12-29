"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface CompareView {
  id: "same-direction" | "as-published" | "dates-missing";
  tabLabel: string;
  euroSubtitle: string;
  euroChange: string;
  euroStartDate: string;
  euroStartValue: string;
  euroEndDate: string;
  euroEndValue: string;
  yenSubtitle: string;
  yenChange: string;
  yenStartDate: string;
  yenStartValue: string;
  yenEndDate: string;
  yenEndValue: string;
  bannerLabel: string;
  bannerText: string;
  bannerTone: "green" | "amber" | "red";
}

const compareViews: CompareView[] = [
  {
    id: "same-direction",
    tabLabel: "Same direction",
    euroSubtitle: "U.S. dollars per 1 euro",
    euroChange: "+0.77%",
    euroStartDate: "Jun 1",
    euroStartValue: "1.2400",
    euroEndDate: "Jun 12",
    euroEndValue: "1.2495",
    yenSubtitle: "U.S. dollars per 1 yen",
    yenChange: "+0.81%",
    yenStartDate: "Jun 1",
    yenStartValue: "0.008000",
    yenEndDate: "Jun 12",
    yenEndValue: "0.008065",
    bannerLabel: "Comparable",
    bannerText:
      "Both show dollars per one unit, on the same two dates. USD/JPY was flipped, and the published rate is kept.",
    bannerTone: "green",
  },
  {
    id: "as-published",
    tabLabel: "As published",
    euroSubtitle: "EUR/USD — U.S. dollars per 1 euro",
    euroChange: "+0.77%",
    euroStartDate: "Jun 1",
    euroStartValue: "1.2400",
    euroEndDate: "Jun 12",
    euroEndValue: "1.2495",
    yenSubtitle: "USD/JPY — Yen per 1 U.S. dollar",
    yenChange: "−0.80%",
    yenStartDate: "Jun 1",
    yenStartValue: "125.00",
    yenEndDate: "Jun 12",
    yenEndValue: "124.00",
    bannerLabel: "Direction mismatch",
    bannerText:
      "EUR/USD puts USD second while USD/JPY puts USD first. Comparing raw signs makes two strengthening currencies look opposite.",
    bannerTone: "amber",
  },
  {
    id: "dates-missing",
    tabLabel: "Dates missing",
    euroSubtitle: "U.S. dollars per 1 euro",
    euroChange: "+0.77%",
    euroStartDate: "Jun 1",
    euroStartValue: "1.2400",
    euroEndDate: "Jun 12",
    euroEndValue: "1.2495",
    yenSubtitle: "U.S. dollars per 1 yen (Jun 12 missing)",
    yenChange: "+0.50%",
    yenStartDate: "Jun 1",
    yenStartValue: "0.008000",
    yenEndDate: "Jun 10",
    yenEndValue: "0.008040",
    bannerLabel: "Date mismatch",
    bannerText:
      "One series ends on June 10 because June 12 has not settled yet. Aligning both dates is required before comparing changes.",
    bannerTone: "red",
  },
];

export default function DirectionSection() {
  const [selectedId, setSelectedId] = useState<CompareView["id"]>("same-direction");
  const current =
    compareViews.find((v) => v.id === selectedId) ?? compareViews[0];

  const bannerClasses =
    current.bannerTone === "green"
      ? {
          wrap: "bg-[#eefaf2]",
          pill: "bg-[#ddf5e5] text-[#13602f]",
        }
      : current.bannerTone === "amber"
        ? {
            wrap: "bg-[#fff6e3]",
            pill: "bg-[#fff0d2] text-[#7a4b00]",
          }
        : {
            wrap: "bg-[#fde5e2]/60",
            pill: "bg-[#fde5e2] text-[#97231a]",
          };

  return (
    <section id="direction" className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            A falling number can mean a rising currency.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            USD/JPY fell and EUR/USD rose, yet both the yen and the euro gained
            against the dollar. Match the direction and the dates before you
            compare.
          </p>
        </Reveal>

        <Reveal delay={0.06} className="mt-[44px] flex justify-center">
          <div
            role="tablist"
            aria-label="How to compare"
            className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
          >
            {compareViews.map((view) => {
              const isActive = view.id === selectedId;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(view.id)}
                  className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                    isActive
                      ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                      : "text-[#3c4a60] hover:text-[#171334]"
                  }`}
                >
                  {view.tabLabel}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-[24px] grid grid-cols-1 gap-[20px] md:grid-cols-2">
          <article className="relative flex min-h-[400px] items-end overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src="/images/markets/currencies-fx/compare-euro-amsterdam.webp"
              alt="Amsterdam canal houses"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a10301a] via-[#0a10308c] via-[45%] to-[#0a1030f2] to-[85%]"
            />
            <div className="relative flex w-full flex-col gap-[18px] px-[28px] py-[26px]">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[25px] font-bold leading-[1.3] text-white">
                    Euro
                  </h3>
                  <p className="text-[16px] leading-[24.8px] text-white">
                    {current.euroSubtitle}
                  </p>
                </div>
                <p className="text-[38px] font-bold leading-none text-white">
                  {current.euroChange}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-[14px] border-t border-white/35 pt-[16px]">
                <div>
                  <dt className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                    {current.euroStartDate}
                  </dt>
                  <dd className="text-[21px] font-semibold leading-[1.55] text-white">
                    {current.euroStartValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                    {current.euroEndDate}
                  </dt>
                  <dd className="text-[21px] font-semibold leading-[1.55] text-white">
                    {current.euroEndValue}
                  </dd>
                </div>
              </dl>
            </div>
          </article>

          <article className="relative flex min-h-[400px] items-end overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src="/images/markets/currencies-fx/compare-yen-tokyo.webp"
              alt="Tokyo Shibuya night crossing"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a10301a] via-[#0a10308c] via-[45%] to-[#0a1030f2] to-[85%]"
            />
            <div className="relative flex w-full flex-col gap-[18px] px-[28px] py-[26px]">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-[25px] font-bold leading-[1.3] text-white">
                    Japanese yen
                  </h3>
                  <p className="text-[16px] leading-[24.8px] text-white">
                    {current.yenSubtitle}
                  </p>
                </div>
                <p className="text-[38px] font-bold leading-none text-white">
                  {current.yenChange}
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-[14px] border-t border-white/35 pt-[16px]">
                <div>
                  <dt className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                    {current.yenStartDate}
                  </dt>
                  <dd className="text-[21px] font-semibold leading-[1.55] text-white">
                    {current.yenStartValue}
                  </dd>
                </div>
                <div>
                  <dt className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                    {current.yenEndDate}
                  </dt>
                  <dd className="text-[21px] font-semibold leading-[1.55] text-white">
                    {current.yenEndValue}
                  </dd>
                </div>
              </dl>
            </div>
          </article>
        </Reveal>

        <Reveal delay={0.14} className="mt-[14px]">
          <div
            className={`flex flex-wrap items-center gap-x-[18px] gap-y-[10px] rounded-[14px] px-[24px] py-[18px] ${bannerClasses.wrap}`}
          >
            <span
              className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${bannerClasses.pill}`}
            >
              {current.bannerLabel}
            </span>
            <p className="flex-1 text-[16px] font-semibold leading-[1.55] text-[#171334]">
              {current.bannerText}
            </p>
          </div>
          <p className="mt-[14px] text-[14.5px] leading-[1.5] text-[#56637a]">
            Illustrative rates of the same type. Changes are rounded to two
            decimal places. This is not a ranking or a recommendation.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
