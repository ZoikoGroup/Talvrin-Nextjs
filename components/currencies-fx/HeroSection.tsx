import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const metadataItems = [
  { label: "Base", value: "Euro, the one unit" },
  { label: "Quote", value: "U.S. dollar, the price" },
  { label: "Rate type", value: "Mid, not tradable" },
  { label: "As of", value: "Jun 12, 2026, 15:00 UTC" },
  { label: "Source", value: "Example publisher" },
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
          src="/images/markets/currencies-fx/hero-backdrop.webp"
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
        <div className="h-[44px]" aria-hidden="true" />
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col items-start gap-[12px]">
            <p className="text-[16px] font-semibold uppercase tracking-[0.64px] text-[#f5b83d]">
              MARKETS / CURRENCIES &amp; FX
            </p>
            <div className="h-[5px] w-[76px] bg-[#6f5bff]" aria-hidden="true" />

            <h1 className="pt-[9px] text-4xl font-bold leading-[1.05] tracking-[-1.188px] text-white sm:text-5xl lg:text-[54px] lg:leading-[56.69px]">
              Research currencies and FX with the evidence in view.
            </h1>

            <p className="max-w-[640px] pt-[10px] text-[19px] leading-[1.5] text-[#d5d8ec]">
              Explore currency-market questions through source-linked
              observations, publication context and change history where
              coverage is released.
            </p>

            <div className="flex flex-wrap items-center gap-[14px] pt-[18px]">
              <Link
                href="#coverage"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View market coverage
              </Link>
              <Link
                href="#pairs"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See a worked example
              </Link>
            </div>

            <p className="pt-[7px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
              Research and intelligence only. No trade execution or guaranteed FX
              quotes.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <figure className="overflow-hidden rounded-[16px] bg-white shadow-[0px_30px_70px_0px_rgba(2,4,24,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#e5e4ea] px-[24px] py-[16px]">
                <figcaption className="text-[18px] font-bold leading-[1.55] text-[#171334]">
                  How to read one rate
                </figcaption>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Conceptual example, not a quote
                </span>
              </div>

              <div className="flex flex-col items-center justify-center gap-6 px-6 py-[30px] sm:flex-row sm:gap-[20px]">
                <div className="flex flex-1 flex-col items-center gap-[14px]">
                  <div
                    className="relative flex size-[124px] items-center justify-center rounded-full shadow-[0px_17.36px_37.2px_0px_rgba(10,16,48,0.35)]"
                    style={{
                      background:
                        "radial-gradient(circle at 32% 26%, #a99bff 0%, #8c7bff 21%, #6f5bff 42%, #5744df 62%, #3f2cbf 82%)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_0px_0px_5.58px_rgba(255,255,255,0.28),inset_0px_0px_0px_10.54px_rgba(23,19,52,0.22)]"
                    />
                    <span className="relative text-[62px] font-bold leading-none text-white">
                      €
                    </span>
                  </div>
                  <p className="text-[30px] font-bold leading-[1.1] text-[#171334]">
                    1 EUR
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="text-[44px] font-bold leading-none text-[#5a43ea]"
                >
                  =
                </span>

                <div className="flex flex-1 flex-col items-center gap-[14px]">
                  <div
                    className="relative flex size-[124px] items-center justify-center rounded-full shadow-[0px_17.36px_37.2px_0px_rgba(10,16,48,0.35)]"
                    style={{
                      background:
                        "radial-gradient(circle at 32% 26%, #ffe9b8 0%, #fad17b 22.5%, #f8c45c 33.75%, #f5b83d 45%, #d79928 66.5%, #b97a12 88%)",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_0px_0px_5.58px_rgba(255,255,255,0.28),inset_0px_0px_0px_10.54px_rgba(23,19,52,0.22)]"
                    />
                    <span className="relative text-[62px] font-bold leading-none text-[#3d2500]">
                      $
                    </span>
                  </div>
                  <p className="text-[30px] font-bold leading-[1.1] text-[#171334]">
                    1.2500 USD
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-[14px] bg-[#f3f1ff] px-[24px] pb-[22px] pt-[20px] sm:grid-cols-5">
                {metadataItems.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <span className="text-[14.5px] leading-[1.5] text-[#56637a]">
                      {item.label}
                    </span>
                    <span className="text-[14.5px] font-semibold leading-[1.5] text-[#171334]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </figure>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
