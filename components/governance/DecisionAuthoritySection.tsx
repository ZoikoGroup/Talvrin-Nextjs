import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const AUTHORITY_STEPS = [
  { num: 1, title: "Define", body: "What are we deciding, and what not?", gate: false },
  { num: 2, title: "Gather", body: "Collect the evidence for it.", gate: false },
  { num: 3, title: "Review", body: "Someone who knows the field checks it.", gate: true },
  { num: 4, title: "Approve", body: "Someone with authority takes responsibility.", gate: true },
  { num: 5, title: "Publish", body: "It becomes public, within its scope.", gate: false },
  { num: 6, title: "Look again", body: "Check whether it is still true.", gate: false },
];

export default function DecisionAuthoritySection() {
  return (
    <section
      id="decision-authority"
      className="relative overflow-hidden bg-[#071c38] py-20 lg:py-[104px]"
    >
      <Image
        src={`${IMAGE_DIR}/decision-authority-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#04102873] to-[#041028b3]"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[680px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Checking something is not
            <br />
            the same as approving it.
          </h2>
          <p className="mt-4 max-w-[580px] text-[18px] leading-[1.55] text-white sm:text-[19px]">
            Review asks “is this right?” Approval says “yes, and I will answer for it.” They are two
            steps on purpose.
          </p>
        </Reveal>

        <ol className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
          {AUTHORITY_STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={0.04 * idx}>
              <li
                className={`flex h-full min-h-[202px] flex-col rounded-[14px] border p-5 ${
                  step.gate
                    ? "border-white bg-white text-[#171334]"
                    : "border-white/35 bg-[#0a10308c] text-white"
                }`}
              >
                <span className="text-[26px] font-light leading-[1.3]">{step.num}</span>
                <h3 className="mt-3 text-[20px] font-bold leading-[26px]">{step.title}</h3>
                <p className="mt-1.5 text-[16px] leading-[1.55]">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <p className="mt-6 max-w-[760px] text-[16px] leading-[1.55] text-white">
          If something urgent skips a step, that should be written down and looked at afterward. An
          approval is a decision by a person. It does not prove that a system works.
        </p>
      </Container>
    </section>
  );
}
