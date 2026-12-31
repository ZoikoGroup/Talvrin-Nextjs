import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#0B0A10] px-5 pt-[26px] sm:px-8 lg:px-[52px]"
    >
      <Image
        src={`${IMAGE_DIR}/hero-book.webp`}
        alt="Open book surrounded by warm string lights in the dark"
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
            "linear-gradient(180deg, rgba(9, 8, 16, 0.9) 0%, rgba(9, 8, 16, 0.78) 12%, rgba(9, 8, 16, 0) 28%), linear-gradient(100deg, rgba(9, 8, 16, 0.9) 18%, rgba(9, 8, 16, 0.62) 48%, rgba(9, 8, 16, 0.12) 78%)",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[540px] w-full max-w-[1240px] flex-col justify-center pt-[26px] pb-[48px] lg:min-h-[636px] lg:pb-0">
        <div className="flex max-w-[640px] flex-col lg:min-h-[610px] lg:justify-center">
          <p className="text-[16px] font-semibold leading-[1.55] tracking-[0.04em] text-[#F5B83D]">
            COMPANY / MISSION &amp; VISION
          </p>
          <div className="pt-[12px] pb-[22px]">
            <div className="h-[5px] w-[76px] bg-[#6F5BFF]" />
          </div>
          <h1 className="text-[44px] font-bold leading-[1.05] tracking-[-0.022em] text-white sm:text-[56px] lg:text-[68px] lg:leading-[71.39px]">
            Research should
            <br />
            remain connected
            <br />
            to evidence.
          </h1>
          <p className="max-w-[566px] pt-[22px] text-[19px] font-normal leading-[1.5] text-white">
            Talvrin is being built to help people investigate public markets with
            <br className="hidden sm:inline" /> inspectable sources, relevant context and ongoing reassessment.
          </p>
          <div className="flex flex-wrap items-stretch gap-[14px] pt-[30px]">
            <Link
              href="#mission"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6F5BFF] px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-[#5A43EA]"
            >
              Explore our mission
            </Link>
            <Link
              href="/about-talvrin"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-white/10"
            >
              About Talvrin
            </Link>
          </div>
          <p className="pt-[22px] text-[14.5px] font-normal leading-[1.5] text-[#E8E7F1]">
            This page is about purpose. It is not a list of finished features.
          </p>
        </div>
      </div>
    </section>
  );
}
