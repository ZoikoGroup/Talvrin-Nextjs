import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

export default function GlobalScopeSection() {
  return (
    <section
      id="global-scope"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0C5A5C] px-5 py-[88px] sm:px-8 lg:px-[100px] lg:py-[145.5px]"
    >
      <Image
        src={`${IMAGE_DIR}/global-sea-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(3, 38, 44, 0.85) 15%, rgba(3, 38, 44, 0.45) 48%, rgba(3, 38, 44, 0.05) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="flex max-w-[600px] flex-col gap-[17.4px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
            A wide sea, and a small boat.
          </h2>
          <p className="pt-[2.6px] text-[19px] font-normal leading-[1.5] text-white">
            Talvrin is designed for research across public markets. That is
            <br className="hidden sm:inline" /> the ambition.
          </p>
          <p className="text-[18px] font-normal leading-[27.89px] text-white">
            What is available is a separate matter. It varies by market, source,
            <br className="hidden sm:inline" /> jurisdiction, usage rights and what has been released. We do not show a
            <br className="hidden sm:inline" /> map here, because coverage has not been confirmed.
          </p>
          <div className="pt-[12.6px]">
            <Link
              href="/markets/global-markets"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-white/10"
            >
              See Global Markets
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
