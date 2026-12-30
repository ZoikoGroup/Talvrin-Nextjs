import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const PRINCIPLES = [
  {
    icon: `${IMAGE_DIR}/rule-responsible.svg`,
    title: "Someone is responsible",
    body: "Every important decision has one accountable role.",
  },
  {
    icon: `${IMAGE_DIR}/rule-evidence.svg`,
    title: "Evidence comes first",
    body: "We do not make a public claim and look for proof later.",
  },
  {
    icon: `${IMAGE_DIR}/rule-scope.svg`,
    title: "Scope is written down",
    body: "A statement says what it covers and where it stops.",
  },
  {
    icon: `${IMAGE_DIR}/rule-rights.svg`,
    title: "Rights are respected",
    body: "We check what we may do with data before we use it.",
  },
  {
    icon: `${IMAGE_DIR}/rule-review.svg`,
    title: "A second pair of eyes",
    body: "Important decisions are looked at by someone who did not write them.",
  },
  {
    icon: `${IMAGE_DIR}/rule-corrections.svg`,
    title: "Mistakes are corrected in public",
    body: "If we get it wrong, the fix is as visible as the error.",
  },
];

export default function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="relative overflow-hidden bg-[#0b0b0d] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/principles-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#08080c]/35" />

      <Container className="relative z-10">
        <Reveal className="max-w-[640px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Six rules for deciding,
            <br />
            and for saying so.
          </h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map((rule, idx) => (
            <Reveal key={rule.title} delay={0.04 * idx}>
              <li className="flex h-full flex-col rounded-[16px] bg-white px-7 pb-[30px] pt-7">
                <Image
                  src={rule.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="size-[32px]"
                />
                <h3 className="mt-5 text-[21px] font-bold leading-[27.3px] text-[#171334]">
                  {rule.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.55] text-[#46566d]">{rule.body}</p>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.14} className="mt-6 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Proposed
          </span>
          <p className="text-[16px] leading-[1.55] text-white">
            These principles are awaiting company approval.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
