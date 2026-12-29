import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const expectItems = [
  "The base and quote currency, spelled out",
  "The rate type, date and time zone",
  "Gaps, corrections and stale data marked",
  "The source and what its rights allow",
  "A table for every chart",
];

const notFoundItems = [
  "Live or guaranteed quotes",
  "Trade execution or FX dealing",
  "Buy, sell or hold calls",
  "Forecasts presented as facts",
  "Missing data filled in or shown as zero",
];

export default function LimitsSection() {
  return (
    <section id="limits" className="bg-[#171334] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-[44px] lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)]">
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
              What this page will not do.
            </h2>
            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#d5d8ec]">
              Talvrin helps you research currencies. It does not deal in them,
              quote them for trading or tell you what to buy.
            </p>
            <p className="pt-[3px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
              Nothing here is investment, legal or tax advice. Every rate on
              this page is illustrative.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="border-b-[3px] border-[#8b7bff] pb-[14px] text-[20px] font-bold leading-[26px] text-white">
              You can expect
            </h3>
            <ul>
              {expectItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[13px] border-b border-[#3b376c] py-[13px]"
                >
                  <Image
                    src="/images/markets/currencies-fx/icon-limits-check.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="shrink-0"
                  />
                  <span className="text-[16px] leading-[24.8px] text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14}>
            <h3 className="border-b-[3px] border-[#f5b83d] pb-[14px] text-[20px] font-bold leading-[26px] text-white">
              You will not find
            </h3>
            <ul>
              {notFoundItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-[13px] border-b border-[#3b376c] py-[13px]"
                >
                  <Image
                    src="/images/markets/currencies-fx/icon-limits-x.svg"
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="shrink-0"
                  />
                  <span className="text-[16px] leading-[24.8px] text-white">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
