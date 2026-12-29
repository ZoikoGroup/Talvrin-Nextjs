import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const needs = [
  {
    icon: "/images/markets/digital-assets/icon-need-observed.svg",
    label: "When it was observed",
  },
  {
    icon: "/images/markets/digital-assets/icon-need-source.svg",
    label: "Where it came from",
  },
  {
    icon: "/images/markets/digital-assets/icon-need-venues.svg",
    label: "Which venues count",
  },
  {
    icon: "/images/markets/digital-assets/icon-need-method.svg",
    label: "How it was worked out",
  },
];

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[#f3f4f4]"
    >
      <Container>
        <div className="relative grid grid-cols-1 items-center gap-10 pb-[40px] pt-[48px] lg:min-h-[556px] lg:grid-cols-[minmax(0,590px)_minmax(0,1fr)] lg:gap-8 lg:pb-[48px]">
          <Reveal className="relative z-10 flex flex-col items-start gap-[22px]">
            <h1 className="text-4xl font-bold leading-[1.05] tracking-[-1.299px] text-[#171334] sm:text-5xl lg:text-[59px] lg:leading-[61.98px]">
              Research digital assets with evidence you can trace.
            </h1>

            <p className="max-w-[520px] text-[19px] leading-[1.5] text-[#46566d]">
              Explore approved research, market observations and source-linked
              context with clear timestamps, methodology and limitations.
            </p>

            <div className="flex flex-col items-start gap-[14px] pt-[6px]">
              <Link
                href="#research-library"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
              >
                Explore digital-asset research
              </Link>
              <Link
                href="#sources"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-[#b9bfd0] bg-white px-[26px] text-[17px] font-semibold text-[#171334] transition-colors hover:bg-[#efecff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
              >
                Understand sources and methodology
              </Link>
            </div>

            <p className="text-[14.5px] leading-[1.5] text-[#46566d]">
              Research only. Talvrin is not a trading venue, wallet, broker or
              adviser.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative h-[380px] sm:h-[480px] lg:absolute lg:right-[-100px] lg:top-0 lg:h-[576px] lg:w-[864px]"
          >
            <div
              className="relative h-full w-full"
              style={{
                maskImage: "url('/images/markets/digital-assets/hero-mask.svg')",
                WebkitMaskImage:
                  "url('/images/markets/digital-assets/hero-mask.svg')",
                maskSize: "100% 100%",
                WebkitMaskSize: "100% 100%",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            >
              <Image
                src="/images/markets/digital-assets/hero-bitcoin-usd.webp"
                alt="A bitcoin souvenir coin beside a fifty-dollar bill on a white table"
                fill
                priority
                sizes="(min-width: 1024px) 864px, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="absolute left-[18%] top-[12%] hidden rounded-[10px] bg-white px-[15px] py-[11px] shadow-[0px_12px_17px_rgba(23,19,52,0.16)] sm:block lg:left-[23%]">
              <p className="text-[16px] font-bold leading-[1.4] text-[#171334]">
                The quote currency
              </p>
              <p className="text-[14.5px] leading-[1.4] text-[#171334]">
                What the price is measured in
              </p>
              <span
                aria-hidden="true"
                className="absolute left-[44%] top-full h-[54px] w-[2px] bg-[#6f5bff]"
              />
            </div>

            <div className="absolute bottom-[15%] right-[4%] hidden rounded-[10px] bg-white px-[15px] py-[11px] shadow-[0px_12px_17px_rgba(23,19,52,0.16)] sm:block">
              <span
                aria-hidden="true"
                className="absolute bottom-full left-1/2 h-[34px] w-[2px] -translate-x-1/2 bg-[#6f5bff]"
              />
              <p className="text-[16px] font-bold leading-[1.4] text-[#171334]">
                The asset
              </p>
              <p className="text-[14.5px] leading-[1.4] text-[#171334]">
                Name, network, identifier
              </p>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#d5d7da] py-[20px]">
          <p className="text-[15.5px] font-bold leading-[24px] text-[#171334]">
            Before you see a number, you see:
          </p>
          <ul className="flex flex-wrap items-center gap-x-[40px] gap-y-3 xl:gap-x-[68px]">
            {needs.map((item) => (
              <li key={item.label} className="flex items-center gap-[10px]">
                <Image
                  src={item.icon}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                  className="shrink-0"
                />
                <span className="text-[15.5px] leading-[24px] text-[#171334]">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
