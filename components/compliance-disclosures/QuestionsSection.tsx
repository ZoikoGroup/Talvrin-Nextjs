import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const QUESTIONS = [
  {
    icon: `${IMAGE_DIR}/q-advice.svg`,
    title: "Is this investment advice?",
    href: "#research-boundary",
  },
  {
    icon: `${IMAGE_DIR}/q-live.svg`,
    title: "Is market information live?",
    href: "#stale-market",
  },
  {
    icon: `${IMAGE_DIR}/q-copy.svg`,
    title: "Can I copy or share it?",
    href: "#data-rights",
  },
  {
    icon: `${IMAGE_DIR}/q-ai.svg`,
    title: "How is AI used?",
    href: "#ai-disclosures",
  },
  {
    icon: `${IMAGE_DIR}/q-conflicts.svg`,
    title: "Are there conflicts of interest?",
    href: "#conflicts",
  },
  {
    icon: `${IMAGE_DIR}/q-jurisdiction.svg`,
    title: "Does it apply where I live?",
    href: "#jurisdictions",
  },
  {
    icon: `${IMAGE_DIR}/q-data.svg`,
    title: "What about my data?",
    href: "#privacy-security",
  },
  {
    icon: `${IMAGE_DIR}/q-document.svg`,
    title: "Which document applies?",
    href: "#legal-documents",
  },
];

export default function QuestionsSection() {
  return (
    <section id="questions" className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
        <Reveal>
          <div className="relative h-[400px] sm:h-[480px] lg:h-[520px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/questions-analyst.webp`}
              alt="Researcher reviewing printed financial charts at a desk"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            What would you like to know?
          </h2>
          <p className="mt-[18px] max-w-[600px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            Each question leads to one short statement and the document that governs it.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-x-11 sm:grid-cols-2">
            {QUESTIONS.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="group flex min-h-[86px] items-center gap-4 border-t border-[#dcdaea] py-3.5 transition-colors hover:border-[#6f5bff]"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="size-[28px] shrink-0"
                />
                <span className="flex-1 pl-1.5 text-[16px] font-bold leading-[1.35] text-[#171334]">
                  {item.title}
                </span>
                <span className="text-[16px] font-semibold text-[#5a43ea] transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
