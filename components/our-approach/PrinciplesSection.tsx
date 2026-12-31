import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

const PRINCIPLES = [
  {
    title: "Support what we say",
    body: (
      <>
        Every important statement needs evidence
        <br className="hidden sm:inline" /> behind it.
      </>
    ),
  },
  {
    title: "Keep the link",
    body: (
      <>
        A source stays attached, so anyone can
        <br className="hidden sm:inline" /> check.
      </>
    ),
  },
  {
    title: "Context comes first",
    body: (
      <>
        Read the date and place before drawing a
        <br className="hidden sm:inline" /> conclusion.
      </>
    ),
  },
  {
    title: "Admit the limits",
    body: "Say what is missing in plain words.",
  },
  {
    title: "Label AI",
    body: (
      <>
        Help from a tool is marked as help from a
        <br className="hidden sm:inline" /> tool.
      </>
    ),
  },
  {
    title: "State real coverage",
    body: "Describe what exists, not what is planned.",
  },
  {
    title: "Leave the judgment to people",
    body: (
      <>
        Someone must stand behind each
        <br className="hidden sm:inline" /> conclusion.
      </>
    ),
  },
];

export default function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="relative h-[400px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[520px] lg:h-[760px]">
          <Image
            src={`${IMAGE_DIR}/principles-lines.webp`}
            alt="Dark lines crossing over a bright yellow surface"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[16px]">
          <h2 className="pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Seven principles, and
            <br />
            what each one asks of us.
          </h2>

          <ol className="grid grid-cols-1 gap-x-[56px] pt-[14px] sm:grid-cols-2">
            {PRINCIPLES.map((item) => (
              <li
                key={item.title}
                className="flex flex-col gap-[3.4px] border-t border-[#D5D3E4] py-[20px] sm:min-h-[120.59px]"
              >
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  {item.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <p>
            <Link
              href="/trust/evidence-standards"
              className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
            >
              Read the evidence standards
              <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
