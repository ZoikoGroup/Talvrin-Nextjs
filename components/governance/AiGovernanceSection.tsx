import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const AI_MAY = [
  "Help find and sort sources",
  "Suggest a summary to check",
  "Point out that something changed",
  "Explain a term in simpler words",
];

const AI_DOES_NOT = [
  "Count as a source",
  "Approve a statement",
  "Decide what a change means for you",
  "Give personal investment advice",
];

export default function AiGovernanceSection() {
  return (
    <section
      id="ai-governance"
      className="relative overflow-hidden bg-[#0d0a24] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/ai-governance-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#08081e]/42" />

      <Container className="relative z-10">
        <Reveal className="max-w-[640px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            A tool cannot be
            <br />
            responsible. People are.
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="rounded-[16px] bg-white/[0.96] px-7 pb-8 pt-8 sm:px-[38px]">
              <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">
                AI may, where released
              </h3>
              <ul className="mt-3.5 divide-y divide-[#171334]/12 border-t border-[#171334]/12">
                {AI_MAY.map((item) => (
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
              <h3 className="text-[25px] font-bold leading-[1.3] text-[#171334]">AI does not</h3>
              <ul className="mt-3.5 divide-y divide-[#171334]/12 border-t border-[#171334]/12">
                {AI_DOES_NOT.map((item) => (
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

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5">
          <p className="text-[16px] leading-[1.55] text-white">
            We make no claims here about a model’s accuracy, provider or training.
          </p>
          <Link
            href="/trust/ai-principles"
            className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#cfc6ff] transition-colors hover:text-white"
          >
            Read the AI Principles →
          </Link>
        </div>
      </Container>
    </section>
  );
}
