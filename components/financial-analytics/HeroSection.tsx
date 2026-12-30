import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const bars = [
  { year: "FY21", value: "356.2", height: 123, current: false },
  { year: "FY22", value: "371.9", height: 129, current: false },
  { year: "FY23", value: "388.4", height: 135, current: false },
  { year: "FY24", value: "402.7", height: 139, current: false },
  { year: "FY25", value: "418.5", height: 145, current: true },
];

const sourceDetails = [
  { label: "Source", value: "Annual Report FY2025 (example)" },
  { label: "Period observed", value: "12 months to Dec 31, 2025" },
  { label: "Published", value: "Mar 12, 2026" },
  { label: "Retrieved", value: "Mar 13, 2026, 09:20 UTC" },
  { label: "Version", value: "2 of 2, replaces 412.0" },
];

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[#0a1030] pb-[72px] pt-[26px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:left-[28%]"
      >
        <Image
          src="/images/product/financial-analytics/hero-backdrop.webp"
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1030] from-[30%] via-[#0a1030db] via-[52%] to-[#0a103080]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col items-start gap-[12px]">
            <p className="text-[16px] font-semibold uppercase tracking-[0.64px] text-[#f5b83d]">
              PRODUCT / FINANCIAL ANALYTICS
            </p>
            <div className="h-[5px] w-[76px] bg-[#6f5bff]" aria-hidden="true" />

            <h1 className="pt-[9px] text-4xl font-bold leading-[1.05] tracking-[-1.232px] text-white sm:text-5xl lg:text-[56px] lg:leading-[58.8px]">
              Financial analytics you can trace back to the evidence.
            </h1>

            <p className="max-w-[640px] pt-[10px] text-[19px] leading-[1.5] text-[#d5d8ec]">
              Explore financial measures in context, inspect the supporting
              sources, and understand what changed before forming a research
              view.
            </p>

            <div className="flex flex-wrap items-center gap-[14px] pt-[18px]">
              <Link
                href="/request-access"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Request Access
              </Link>
              <Link
                href="#workflow"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore the research workflow
              </Link>
            </div>

            <p className="pt-[8px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
              Research and intelligence only. No trade execution, stock tips or
              investment advice.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="overflow-hidden rounded-[16px] bg-white shadow-[0px_30px_70px_0px_rgba(2,4,24,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#e5e4ea] px-[22px] py-[16px]">
                <figcaption className="text-[18px] font-bold leading-[1.55] text-[#171334]">
                  Revenue, Example Issuer A
                </figcaption>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Illustrative example, not live data
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr]">
                <div className="flex flex-col px-[22px] pb-[24px] pt-[20px]">
                  <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                    USD millions, fiscal years
                  </p>

                  <div
                    className="flex h-[186px] items-end justify-center gap-[16px] border-b border-[#cfcddd] pt-[8px]"
                    aria-label="Illustrative revenue in USD millions: 356.2 in fiscal 2021, 371.9 in 2022, 388.4 in 2023, 402.7 in 2024 and 418.5 in 2025, revised from 412.0."
                  >
                    {bars.map((bar) => (
                      <div
                        key={bar.year}
                        className="flex h-full flex-1 flex-col items-center justify-end"
                      >
                        <span className="pb-[4px] text-center text-[14px] font-semibold leading-[1.55] text-[#171334]">
                          {bar.value}
                        </span>
                        <div
                          className={
                            bar.current
                              ? "w-full rounded-t-[5px] bg-[#5a43ea]"
                              : "w-full rounded-t-[5px] bg-[#b9adff]"
                          }
                          style={{ height: `${bar.height}px` }}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex items-start justify-center gap-[16px] pb-[18px] pt-[6px]">
                    {bars.map((bar) => (
                      <span
                        key={bar.year}
                        className={
                          bar.current
                            ? "flex-1 text-center text-[14.5px] font-bold leading-[1.5] text-[#3f2cbf]"
                            : "flex-1 text-center text-[14.5px] font-normal leading-[1.5] text-[#56637a]"
                        }
                      >
                        {bar.year}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-start gap-[12px] rounded-[10px] bg-[#fff6e3] px-[14px] py-[12px]">
                    <div className="pt-[2px]">
                      <Image
                        src="/images/product/financial-analytics/icon-revised-history.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="shrink-0"
                      />
                    </div>
                    <p className="text-[14.5px] leading-[1.5] text-[#171334]">
                      <strong className="font-bold">FY25 was revised.</strong>{" "}
                      First published as 412.0. Both versions stay visible.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col bg-[#f3f1ff] px-[22px] py-[20px]">
                  <p className="text-[16px] font-bold leading-[1.55] text-[#171334]">
                    Where 418.5 comes from
                  </p>

                  <dl className="flex flex-col gap-[11px] pt-[10px]">
                    {sourceDetails.map((item) => (
                      <div key={item.label}>
                        <dt className="text-[14.5px] leading-[1.5] text-[#56637a]">
                          {item.label}
                        </dt>
                        <dd className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <Link
                    href="#evidence"
                    className="mt-auto inline-flex min-h-[44px] items-center pt-[10px] text-[14.5px] font-semibold leading-[1.5] text-[#4a35d0] transition-colors hover:text-[#3f2cbf]"
                  >
                    See the full source record →
                  </Link>
                </div>
              </div>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
