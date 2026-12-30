import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const TALVRIN_IS = [
  "A place to read and organize research",
  "A way to trace a claim to its source",
  "General information, the same for every reader",
  "Open about what it does not know",
];

const TALVRIN_IS_NOT = [
  "A broker, an exchange or a way to place orders",
  "A source of recommendations made for you",
  "A promise about returns or future prices",
  "A replacement for a qualified adviser",
];

export default function ResearchBoundarySection() {
  return (
    <section
      id="research-boundary"
      className="relative overflow-hidden bg-[#3d5230] py-20 lg:py-[110px]"
    >
      <Image
        src={`${IMAGE_DIR}/boundary-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#0e1a0e]/45" />

      <Container className="relative z-10">
        <Reveal className="max-w-[700px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Where research stops
            <br />
            and advice would begin.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[16px] bg-white/[0.96] px-7 pb-8 pt-8 sm:px-[38px]">
              <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">Talvrin is</h3>
              <ul className="mt-3.5 divide-y divide-[#171334]/12 border-t border-[#171334]/12">
                {TALVRIN_IS.map((item) => (
                  <li key={item} className="flex items-start gap-5 py-[13px]">
                    <Image
                      src={`${IMAGE_DIR}/check-green.svg`}
                      alt=""
                      width={24}
                      height={24}
                      className="mt-0.5 size-[24px] shrink-0"
                    />
                    <span className="text-[16px] leading-[1.55] text-[#171334]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[16px] bg-white/[0.96] px-7 pb-8 pt-8 sm:px-[38px]">
              <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">Talvrin is not</h3>
              <ul className="mt-3.5 divide-y divide-[#171334]/12 border-t border-[#171334]/12">
                {TALVRIN_IS_NOT.map((item) => (
                  <li key={item} className="flex items-start gap-5 py-[13px]">
                    <Image
                      src={`${IMAGE_DIR}/cross-red.svg`}
                      alt=""
                      width={24}
                      height={24}
                      className="mt-0.5 size-[24px] shrink-0"
                    />
                    <span className="text-[16px] leading-[1.55] text-[#171334]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14} className="mt-6 rounded-[16px] bg-[#171334] px-8 py-6">
          <p className="text-[18px] leading-[1.5] text-white sm:text-[19px]">
            Talvrin presents research and market intelligence; not a trading execution service or
            source of personalized investment recommendations. Review underlying sources and
            applicable terms.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
