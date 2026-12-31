import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const WALKTHROUGH_STEPS = [
  { step: "Ask", text: "Did the scope of note A change?" },
  { step: "Discover", text: "Note A turns up first, then clarification B." },
  { step: "Inspect", text: "A is about period 1. B is about period 2." },
  {
    step: "Understand",
    text: "B updates A. One gap between them is not explained.",
  },
  {
    step: "Build",
    text: "We write: “Wider from period 2. Gap still open.”",
  },
  {
    step: "Monitor",
    text: "B gets a second version. Later, its page stops loading.",
  },
  {
    step: "Reassess",
    text: (
      <>
        We reread our view, keep the gap open and note both
        <br className="hidden sm:inline" /> events.
      </>
    ),
  },
];

export default function WalkthroughSection() {
  return (
    <section
      id="walkthrough-faq"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[18px]">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            One small question, start to finish.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            A fictional policy note goes through all seven steps. No
            <br className="hidden lg:inline" /> real office, rule or market is involved.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[36px] pt-[26px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-stretch lg:gap-[56px]">
          <ol className="flex flex-col rounded-[16px] bg-white px-[24px] pt-[14px] pb-[20px] sm:px-[34px]">
            {WALKTHROUGH_STEPS.map((item, idx) => (
              <li
                key={item.step}
                className={`flex flex-col gap-1 border-t border-[rgba(23,19,52,0.14)] py-[18px] sm:flex-row sm:items-start sm:gap-0 sm:py-[20px] ${
                  idx === 0 ? "border-t-0" : ""
                }`}
              >
                <span className="inline-flex w-[68px] shrink-0 items-center text-[15px] font-semibold text-[#5A43EA]">
                  {idx + 1}
                </span>
                <b className="w-[140px] shrink-0 text-[18px] font-bold leading-[1.55] text-[#171334]">
                  {item.step}
                </b>
                <span className="flex-1 text-[16px] font-normal leading-[24.8px] text-[#171334]">
                  {item.text}
                </span>
              </li>
            ))}
          </ol>

          <div className="relative h-[360px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[440px] lg:h-[511.94px]">
            <Image
              src={`${IMAGE_DIR}/walkthrough-cliff.webp`}
              alt="Person standing on a cliff path above a bay at sunrise"
              fill
              sizes="(max-width: 1024px) 100vw, 493px"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
            Fictional example
          </span>
        </div>
      </div>
    </section>
  );
}
