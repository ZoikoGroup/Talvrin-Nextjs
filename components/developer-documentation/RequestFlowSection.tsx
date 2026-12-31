import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const STEPS = [
  {
    num: "1",
    title: "Say what you want",
    body: (
      <>
        Which source, which period and
        <br className="hidden lg:inline" /> which version.
      </>
    ),
  },
  {
    num: "2",
    title: (
      <>
        Check that it makes
        <br className="hidden lg:inline" /> sense
      </>
    ),
    body: (
      <>
        A period that ends before it
        <br className="hidden lg:inline" /> starts gets a clear “no”.
      </>
    ),
  },
  {
    num: "3",
    title: "Check the rights",
    body: (
      <>
        May this person see it? May they
        <br className="hidden lg:inline" /> store it or share it?
      </>
    ),
  },
  {
    num: "4",
    title: (
      <>
        Send only what is
        <br className="hidden lg:inline" /> allowed
      </>
    ),
    body: (
      <>
        With its version, dates and unit
        <br className="hidden lg:inline" /> attached. Gaps are marked as
        <br className="hidden lg:inline" /> gaps.
      </>
    ),
  },
  {
    num: "5",
    title: "Note what was sent",
    body: (
      <>
        So a later correction can find
        <br className="hidden lg:inline" /> everyone it affects.
      </>
    ),
  },
];

export default function RequestFlowSection() {
  return (
    <section
      id="request"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#12201F] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:pt-[95.2px] lg:pb-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/request-bg.webp`}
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
            "linear-gradient(180deg, rgba(8, 14, 30, 0.86) 0%, rgba(8, 14, 30, 0.82) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[17px]">
        <h2 className="max-w-[680px] pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
          What should happen between
          <br />
          a question and an answer.
        </h2>
        <p className="max-w-[580px] text-[19px] font-normal leading-[29.44px] text-white">
          If software ever asks Talvrin for information, these five things would
          <br className="hidden sm:inline" /> need to happen in this order. It is a plan, not a description of a
          <br className="hidden sm:inline" /> working service.
        </p>

        <ol className="grid grid-cols-1 gap-[20px] pt-[31px] sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((item) => (
            <li
              key={item.num}
              className="flex flex-col gap-[5.4px] border-t-[3px] border-[#F5B83D] pt-[18px]"
            >
              <p className="text-[26px] font-light leading-[1.55] text-white">
                {item.num}
              </p>
              <h3 className="text-[21px] font-bold leading-[1.25] text-white">
                {item.title}
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-white">
                {item.body}
              </p>
            </li>
          ))}
        </ol>

        <p className="max-w-[760px] pt-[22.5px] text-[16px] font-normal leading-[24.8px] text-white">
          The point of step 3: rights are checked before anything is sent, not after. An answer that must be taken
          <br className="hidden sm:inline" /> back was never a safe answer.
        </p>
      </div>
    </section>
  );
}
