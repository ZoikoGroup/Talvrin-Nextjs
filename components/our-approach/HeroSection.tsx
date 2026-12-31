import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

const CHAIN_STEPS = [
  {
    image: `${IMAGE_DIR}/hero-question.webp`,
    alt: "Question step",
    title: "Question",
    caption: "What do I want to know?",
  },
  {
    image: `${IMAGE_DIR}/hero-source.webp`,
    alt: "Source step",
    title: "Source",
    caption: "Who said it, and when?",
  },
  {
    image: `${IMAGE_DIR}/hero-context.webp`,
    alt: "Context step",
    title: "Context",
    caption: "What does it cover?",
  },
  {
    image: `${IMAGE_DIR}/hero-view.webp`,
    alt: "View step",
    title: "View",
    caption: "What do I think now?",
  },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="w-full px-5 pt-[26px] pb-[84px] sm:px-8 lg:px-[52px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(240, 237, 251, 1) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[40px] pt-[26px]">
        <div className="grid grid-cols-1 gap-[32px] pt-[4px] lg:min-h-[269.36px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-[72px] lg:gap-y-[32px]">
          <div className="flex flex-col gap-[12px] self-end">
            <p className="text-[16px] font-semibold leading-[1.55] tracking-[0.04em] text-[#5A43EA]">
              COMPANY / OUR APPROACH
            </p>
            <div className="h-[5px] w-[76px] bg-[#6F5BFF]" />
            <h1 className="pt-[9.19px] text-[44px] font-bold leading-[1.05] tracking-[-0.022em] text-[#171334] sm:text-[54px] lg:text-[64px] lg:leading-[67.19px]">
              Start with evidence.
              <br />
              Keep the research
              <br />
              view open to change.
            </h1>
          </div>

          <div className="flex flex-col gap-[24px] self-end">
            <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
              Talvrin’s approach connects questions to
              <br className="hidden sm:inline" /> inspectable sources, contextual interpretation and
              <br className="hidden sm:inline" /> ongoing reassessment.
            </p>
            <div className="flex flex-wrap items-stretch gap-[14px]">
              <Link
                href="#principles"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6F5BFF] px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-[#5A43EA]"
              >
                Explore our approach
              </Link>
              <Link
                href="/research/talvrin-methodology"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-[#B9BFD0] bg-white px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-[#171334] transition-colors hover:border-[#6F5BFF] hover:text-[#5A43EA]"
              >
                Talvrin Methodology
              </Link>
            </div>
          </div>
        </div>

        <ol className="relative grid grid-cols-1 gap-8 pt-[16px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[120px] right-[136.39px] left-[136.39px] hidden h-[2px] border-t-2 border-dashed border-[#6F5BFF] lg:block"
          />
          {CHAIN_STEPS.map((step) => (
            <li
              key={step.title}
              className="relative z-10 flex flex-col items-center px-[14px] text-center"
            >
              <div className="relative h-[208px] w-[208px] overflow-hidden rounded-full border-[8px] border-[#F6F5FB] bg-[#171334] shadow-[0px_18px_44px_0px_rgba(23,19,52,0.2)]">
                <Image
                  src={step.image}
                  alt={step.alt}
                  width={192}
                  height={192}
                  sizes="192px"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <h2 className="pt-[17px] pb-[0.59px] text-[23px] font-bold leading-[1.2] tracking-[-0.02em] text-[#171334]">
                {step.title}
              </h2>
              <p className="pt-[4px] text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                {step.caption}
              </p>
            </li>
          ))}
        </ol>

        <p className="text-center text-[16px] font-normal leading-[24.8px] text-[#56637A]">
          For research only. Nothing here is a recommendation to buy or sell.
        </p>
      </div>
    </section>
  );
}
