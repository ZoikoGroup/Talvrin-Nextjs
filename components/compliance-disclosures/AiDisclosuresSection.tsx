import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function AiDisclosuresSection() {
  return (
    <section
      id="ai-disclosures"
      className="relative overflow-hidden bg-[#070b1c] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/ai-disclosures-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#050818d1] from-[20%] via-[#05081840] via-50% to-[#0508188c]"
      />

      <Container className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[152px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            AI can help you read. It is not what you should quote.
          </h2>
          <p className="mt-[18px] max-w-[520px] text-[18px] leading-[1.5] text-white sm:text-[19px]">
            When a tool helps to write or sort something, the text should say so. Its output is
            never treated as a source.
          </p>
          <div className="mt-4">
            <Link
              href="/trust/ai-principles"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#cfc6ff] transition-colors hover:text-white"
            >
              Read the AI principles →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="flex flex-col gap-3.5">
          <div className="rounded-[16px] bg-white px-[30px] py-[26px]">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-[7px] bg-[#ddf5e5] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#13602f]">
                Source
              </span>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative
              </span>
            </div>
            <p className="mt-3 text-[20px] font-semibold leading-[1.4] text-[#171334]">
              “The change applies to reports filed after October 1, 2026.”
            </p>
            <p className="mt-2.5 text-[16px] leading-[1.55] text-[#56637a]">
              Example Market Authority, notice 14, page 2
            </p>
          </div>

          <div className="rounded-[16px] bg-[#efecff] px-[30px] py-[26px]">
            <div>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                AI-assisted summary
              </span>
            </div>
            <p className="mt-3 text-[20px] font-semibold leading-[1.4] text-[#171334]">
              New filing rules start in the fall.
            </p>
            <p className="mt-2.5 text-[16px] leading-[1.55] text-[#56637a]">
              Useful to skim. It dropped the exact date, which is why you should open the notice.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
