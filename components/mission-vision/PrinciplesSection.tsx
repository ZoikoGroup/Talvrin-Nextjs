import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

const PRINCIPLES = [
  {
    title: (
      <>
        Evidence behind every
        <br />
        claim
      </>
    ),
    body: (
      <>
        If we cannot point to a source, we
        <br className="hidden lg:inline" /> do not state it as fact.
      </>
    ),
  },
  {
    title: "Go to the original",
    body: (
      <>
        A summary can lead you there. It
        <br className="hidden lg:inline" /> cannot replace it.
      </>
    ),
  },
  {
    title: "Keep context and time",
    body: (
      <>
        A fact travels with its date, place
        <br className="hidden lg:inline" /> and version.
      </>
    ),
  },
  {
    title: "Say when AI is involved",
    body: (
      <>
        Its output is labeled and kept
        <br className="hidden lg:inline" /> apart from sources.
      </>
    ),
  },
  {
    title: "People decide",
    body: (
      <>
        Tools can help you look. The
        <br className="hidden lg:inline" /> judgment is yours.
      </>
    ),
  },
  {
    title: (
      <>
        Be honest about
        <br />
        coverage
      </>
    ),
    body: (
      <>
        Gaps are shown as gaps, not
        <br className="hidden lg:inline" /> hidden.
      </>
    ),
  },
  {
    title: "Use only what we may",
    body: (
      <>
        Being able to open something
        <br className="hidden lg:inline" /> does not mean we may share it.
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
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[24px]">
        <div className="grid grid-cols-1 gap-[16px] lg:min-h-[57px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Seven things we try to hold on to.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Each principle has a practical side. If it would not change
            <br className="hidden lg:inline" /> a decision, it does not belong here.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[16px] pt-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, idx) => (
            <li
              key={idx}
              className="flex min-h-[200px] flex-col justify-between rounded-[16px] bg-white px-[24px] pt-[24px] pb-[26px] lg:h-[236px]"
            >
              <h3 className="text-[21px] font-bold leading-[1.25] text-[#171334]">
                {item.title}
              </h3>
              <p className="pt-[14px] text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                {item.body}
              </p>
            </li>
          ))}

          <li className="relative h-[236px] overflow-hidden rounded-[16px] bg-white">
            <Image
              src={`${IMAGE_DIR}/principles-notebook.webp`}
              alt="Blue notebook with an elastic band"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 298px"
              className="object-cover"
            />
          </li>
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-[10px]">
          <p className="text-[16px] font-normal leading-[24.8px] text-[#56637A]">
            A principle is an intention. It is not a certificate.
          </p>
          <Link
            href="/company/our-approach"
            className="inline-flex items-center py-[9.5px] text-[16px] font-semibold leading-[1.55] text-[#5A43EA] transition-opacity hover:opacity-80"
          >
            See how these shape our approach
            <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
