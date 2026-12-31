import Image from "next/image";
import { IMAGE_DIR } from "./shared";

export default function MissionSection() {
  return (
    <section
      id="mission"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[84px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[520px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[22px]">
          <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[10px]">
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[44px]">
              Our mission
            </h2>
            <span className="inline-flex items-center rounded-[7px] bg-[#E7E2FF] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3F2CBF]">
              What we work on today
            </span>
          </div>

          <p className="pt-[3.14px] text-[30px] font-medium leading-[1.28] tracking-[-0.01em] text-[#171334] sm:text-[38px] lg:text-[44px] lg:leading-[56.31px]">
            Help people and organizations
            <br className="hidden lg:inline" /> locate, examine, validate and
            <br className="hidden lg:inline" /> follow public-market evidence so
            <br className="hidden lg:inline" /> they can develop better-supported
            <br className="hidden lg:inline" /> research views.
          </p>

          <p className="max-w-[600px] pt-[2px] text-[17px] font-normal leading-[26.34px] text-[#46566D]">
            In short: find it, check it, and keep an eye on it. A mission describes what we
            <br className="hidden lg:inline" /> try to do. It does not guarantee a result.
          </p>

          <p className="flex flex-wrap items-center gap-[6px] text-[16px] font-normal leading-[24.8px] text-[#171334]">
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Draft wording
            </span>
            <span>Awaiting company approval.</span>
          </p>
        </div>

        <div className="relative h-[360px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[440px] lg:h-[520px]">
          <Image
            src={`${IMAGE_DIR}/mission-notes.webp`}
            alt="Row of people taking notes on paper with pencils"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
