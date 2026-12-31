import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0A1A12] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:pt-[95px] lg:pb-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/trust-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[rgba(6,18,12,0.52)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[17.2px]">
        <h2 className="max-w-[640px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
          New tools, old-fashioned care.
        </h2>
        <p className="max-w-[580px] pb-[0.66px] text-[19px] font-normal leading-[29.44px] text-white">
          AI and governance are there to support research you can inspect.
          <br className="hidden sm:inline" /> They are not a reason to stop inspecting.
        </p>

        <div className="grid grid-cols-1 gap-[24px] pt-[22.79px] md:grid-cols-2">
          <div className="flex flex-col gap-[10px] rounded-[16px] bg-white/96 px-[28px] pt-[33px] pb-[34px] sm:px-[38px]">
            <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">
              AI assistance
            </h3>
            <p className="text-[17px] font-normal leading-[26.34px] text-[#46566D]">
              AI may help with research where such a feature is released. It can be
              <br className="hidden lg:inline" /> wrong, so what it writes stays separate from the evidence.
            </p>
            <div className="pt-[7px]">
              <Link
                href="/trust/ai-principles"
                className="inline-flex items-center py-[10px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
              >
                Read the AI Principles
                <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[10px] rounded-[16px] bg-white/96 px-[28px] pt-[33px] pb-[34px] sm:px-[38px]">
            <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">
              Rights, privacy and security
            </h3>
            <p className="text-[17px] font-normal leading-[26.34px] text-[#46566D]">
              Each needs its own rules, approved by the people responsible. We
              <br className="hidden lg:inline" /> describe them on their own pages, not with badges here.
            </p>
            <div className="pt-[7px]">
              <Link
                href="/trust/trust-center"
                className="inline-flex items-center py-[10px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
              >
                Visit the Trust Center
                <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
