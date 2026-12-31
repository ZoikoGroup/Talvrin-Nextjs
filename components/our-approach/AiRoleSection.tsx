import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

export default function AiRoleSection() {
  return (
    <section className="w-full px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[516.59px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[56px]">
        <div className="relative h-[360px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[440px] lg:h-[516.59px]">
          <Image
            src={`${IMAGE_DIR}/ai-lines.webp`}
            alt="Flowing dark blue and violet lines"
            fill
            sizes="(max-width: 1024px) 100vw, 493px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[12px] py-[11px]">
          <h2 className="pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            AI can carry the bags.
            <br />
            You choose the road.
          </h2>
          <p className="max-w-[640px] pt-[6px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Where it is released, AI may help you find, sort, compare and summarize. It
            <br className="hidden lg:inline" /> can also leave things out or get them wrong.
          </p>

          <div className="grid grid-cols-1 gap-[16px] pt-[14px] sm:grid-cols-2">
            <div className="flex flex-col gap-[11.1px] rounded-[14px] bg-[#EAF8F0] px-[26px] py-[24px]">
              <div>
                <span className="inline-flex items-center rounded-[7px] bg-[#DDF5E5] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#13602F]">
                  Source
                </span>
              </div>
              <p className="text-[18px] font-semibold leading-[26.09px] text-[#171334]">
                “The note applies from period 2 to
                <br className="hidden sm:inline" /> firms with 50 or more
                <br className="hidden sm:inline" /> employees.”
              </p>
            </div>

            <div className="flex flex-col gap-[11.06px] rounded-[14px] bg-[#FFF6E1] px-[26px] pt-[24px] pb-[24px] sm:pb-[50.09px]">
              <div>
                <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                  AI-assisted summary
                </span>
              </div>
              <p className="text-[18px] font-semibold leading-[26.09px] text-[#171334]">
                The rule now covers medium-
                <br className="hidden sm:inline" />
                sized firms.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-[6px] pt-[6px]">
            <p className="text-[17px] font-normal leading-[26.34px] text-[#46566D]">
              The summary is fair, but it dropped “from period 2”. That is why you open the source.
            </p>
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Fictional
            </span>
          </div>

          <p>
            <Link
              href="/trust/ai-principles"
              className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
            >
              Read the AI Principles
              <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
