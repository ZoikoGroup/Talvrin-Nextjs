import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const HABITS = [
  {
    bold: "Never put one in a web page.",
    rest: (
      <>
        Anyone can read the code of a
        <br className="hidden lg:inline" /> page.
      </>
    ),
  },
  {
    bold: "Keep it out of shared code.",
    rest: (
      <>
        Store it in a separate, protected
        <br className="hidden lg:inline" /> place.
      </>
    ),
  },
  {
    bold: "Give it the smallest job.",
    rest: (
      <>
        If it only needs to read, it should not
        <br className="hidden lg:inline" /> be able to write.
      </>
    ),
  },
  {
    bold: "Replace it from time to time,",
    rest: (
      <>
        and at once if you think
        <br className="hidden lg:inline" /> someone has seen it.
      </>
    ),
  },
  {
    bold: "Do not send it in chat or email,",
    rest: (
      <>
        not even to somebody who
        <br className="hidden lg:inline" /> says they are support.
      </>
    ),
  },
];

export default function AccessSection() {
  return (
    <section
      id="access"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[635.95px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Treat a key like a key.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Talvrin does not issue access keys today. These habits
            <br className="hidden lg:inline" /> are worth having for any service you use.
          </p>

          <ul className="flex flex-col pt-[6px]">
            {HABITS.map((habit) => (
              <li
                key={habit.bold}
                className="flex items-start gap-[20px] border-t border-[#D5D3E4] py-[13.4px]"
              >
                <Image
                  src={`${IMAGE_DIR}/check-habit.svg`}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-[2px] h-[24px] w-[24px] shrink-0"
                />
                <p className="text-[16px] leading-[24.8px] text-[#171334]">
                  <strong className="font-bold">{habit.bold}</strong>{" "}
                  {habit.rest}
                </p>
              </li>
            ))}
          </ul>

          <p className="rounded-[12px] bg-[#FFF6E1] px-[22px] pt-[20px] pb-[18px] text-[16px] font-normal leading-[24.8px] text-[#171334]">
            If a website or message offers you a Talvrin API key, do not
            <br className="hidden sm:inline" /> use it. We have not released any.
          </p>
        </div>

        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[580px]">
          <Image
            src={`${IMAGE_DIR}/access-keys.webp`}
            alt="Three metal keys on a ring"
            fill
            sizes="(max-width: 1024px) 100vw, 686px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
