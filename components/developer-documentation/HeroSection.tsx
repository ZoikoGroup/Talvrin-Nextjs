import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

const EXAMPLE_LINES = [
  { key: '"value"', val: "2.1," },
  { key: '"unit"', val: '"percent",' },
  { key: '"source"', val: '"Example Statistics Office",' },
  { key: '"version"', val: "2," },
  { key: '"published"', val: '"2026-06-22",' },
  { key: '"rights"', val: '"view-only"' },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#1A1030] px-5 pt-[26px] pb-[72px] sm:px-8 lg:px-[52px] lg:pb-[88px]"
    >
      <Image
        src={`${IMAGE_DIR}/hero-sky.webp`}
        alt="Purple evening sky full of stars above dark hills"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(14, 8, 36, 0.82) 0%, rgba(14, 8, 36, 0.5) 60%, rgba(14, 8, 36, 0.35) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[44px] pt-[26px] lg:grid-cols-2 lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[12px]">
          <p className="text-[16px] font-semibold leading-[1.55] tracking-[0.04em] text-[#F5B83D]">
            RESOURCES / DEVELOPER DOCUMENTATION
          </p>
          <div className="h-[5px] w-[76px] bg-[#6F5BFF]" />
          <h1 className="pt-[9px] text-[42px] font-bold leading-[1.05] tracking-[-0.022em] text-white sm:text-[52px] lg:text-[61.9px] lg:leading-[65.02px]">
            Build with the
            <br />
            source still attached.
          </h1>
          <p className="pt-[4px] text-[19px] font-normal leading-[1.5] text-white">
            Learn how Talvrin thinks about sources, versions, dates and rights, so
            <br className="hidden lg:inline" /> your own tools can treat evidence with the same care.
          </p>

          <div className="flex flex-wrap items-stretch gap-[14px] pt-[18px] pb-[12px]">
            <Link
              href="#concepts"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6F5BFF] px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-[#5A43EA]"
            >
              Learn the concepts
            </Link>
            <Link
              href="#status"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-white/10"
            >
              See what is available
            </Link>
          </div>

          <p className="rounded-[10px] border border-white/35 bg-[rgba(10,8,34,0.7)] px-[18px] py-[14px] text-[16px] leading-[1.55] text-white">
            <strong className="font-bold">No public Talvrin API has been released.</strong>{" "}
            There are no addresses to call
            <br className="hidden sm:inline" /> and no keys to request yet.
          </p>
        </div>

        <div className="overflow-hidden rounded-[16px] bg-[#0D1230] shadow-[0px_30px_80px_0px_rgba(5,3,20,0.6)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 px-[24px] py-[14px]">
            <span className="text-[15px] font-normal leading-[1.4] text-[#E8E9F7]">
              What a fact should carry
            </span>
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Illustration
            </span>
          </div>
          <pre
            className="overflow-x-auto px-[24px] py-[18px] text-[15px] font-normal leading-[1.75]"
            style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
          >
            <code className="block text-[#CFC6FF]">{"{"}</code>
            {EXAMPLE_LINES.map((line) => (
              <code key={line.key} className="block pl-[18px]">
                <span className="text-[#B9AEFF]">{line.key}</span>
                <span className="text-[#E8E9F7]">: </span>
                <span className="text-[#8FE3B4]">{line.val}</span>
              </code>
            ))}
            <code className="block text-[#CFC6FF]">{"}"}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
