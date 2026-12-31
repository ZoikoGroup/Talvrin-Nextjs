import Image from "next/image";
import { IMAGE_DIR } from "./shared";

export default function VisionSection() {
  return (
    <section
      id="vision"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#2F2C14] px-5 py-[76px] sm:px-8 lg:px-[100px] lg:py-[100.2px]"
    >
      <Image
        src={`${IMAGE_DIR}/vision-bg.webp`}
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
            "linear-gradient(90deg, rgba(14, 16, 14, 0.9) 12%, rgba(14, 16, 14, 0.62) 52%, rgba(14, 16, 14, 0.2) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1240px]">
        <div className="flex max-w-[800px] flex-col gap-[22px]">
          <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[10px]">
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[44px]">
              Our vision
            </h2>
            <span className="inline-flex items-center rounded-[7px] bg-[#E7E2FF] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3F2CBF]">
              What we hope for
            </span>
          </div>

          <p className="pt-[2.97px] text-[30px] font-medium leading-[1.28] tracking-[-0.01em] text-white sm:text-[38px] lg:text-[44px] lg:leading-[56.31px]">
            A future in which serious market
            <br className="hidden lg:inline" /> research remains traceable to its
            <br className="hidden lg:inline" /> sources, interpreted in context and
            <br className="hidden lg:inline" /> revisited as evidence evolves.
          </p>

          <p className="max-w-[600px] pt-[2px] text-[17px] font-normal leading-[26.34px] text-white">
            This is a hope, not a forecast. It has no delivery date.
          </p>

          <p className="flex flex-wrap items-center gap-[6px] text-[16px] font-normal leading-[24.8px] text-white">
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Draft wording
            </span>
            <span>Awaiting company approval.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
