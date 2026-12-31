import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

const WORKFLOW_STEPS = [
  { step: "Ask", desc: "Start with one clear question." },
  { step: "Discover", desc: "Find the sources that could answer it." },
  { step: "Inspect", desc: "Open them. Check who, when and which version." },
  { step: "Understand", desc: "Read each one in its own context." },
  { step: "Build", desc: "Write your view next to the evidence." },
  { step: "Monitor", desc: "Notice when a source changes." },
  { step: "Reassess", desc: "Decide whether your view still holds." },
];

export default function WorkflowSection() {
  return (
    <section
      id="research-workflow"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#1E1024] px-5 py-[76px] sm:px-8 lg:px-[52px] lg:py-[100px]"
    >
      <Image
        src={`${IMAGE_DIR}/workflow-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(20, 10, 30, 0.45) 0%, rgba(20, 10, 30, 0.82) 48%, rgba(20, 10, 30, 0.9) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[44px] lg:min-h-[455px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
        <div className="flex flex-col items-start gap-[16.9px]">
          <h2
            className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]"
            style={{ textShadow: "0px 2px 20px rgba(20, 10, 30, 0.6)" }}
          >
            The walk from
            <br />
            a question to a
            <br />
            view, and back.
          </h2>
          <p className="pb-[9.1px] text-[19px] font-normal leading-[29.44px] text-white">
            Seven steps describe the research we have in mind. They
            <br className="hidden lg:inline" /> explain a way of working. They do not mean every step
            <br className="hidden lg:inline" /> exists in the product.
          </p>
          <Link
            href="/product/overview"
            className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-white/10"
          >
            Explore Product Overview
          </Link>
        </div>

        <ol className="flex flex-col">
          {WORKFLOW_STEPS.map((item, idx) => (
            <li
              key={item.step}
              className="flex min-h-[65px] flex-col gap-1 border-t border-white/30 py-[18px] sm:flex-row sm:items-center sm:gap-0"
            >
              <span className="inline-flex w-[68px] shrink-0 text-[15px] font-semibold text-white/75">
                {idx + 1}
              </span>
              <b className="w-[140px] shrink-0 text-[20px] font-bold leading-[1.55] text-white">
                {item.step}
              </b>
              <span className="flex-1 text-[16px] font-normal leading-[24.8px] text-white">
                {item.desc}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
