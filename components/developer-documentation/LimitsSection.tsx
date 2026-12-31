import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const LIMIT_RULES = [
  {
    title: "Ask once, then remember",
    body: (
      <>
        Save the answer for as long as you are
        <br className="hidden lg:inline" /> allowed to.
      </>
    ),
  },
  {
    title: "Slow down when told to",
    body: (
      <>
        Wait a little longer after each failed try,
        <br className="hidden lg:inline" /> then stop.
      </>
    ),
  },
  {
    title: "Take small helpings",
    body: (
      <>
        Ask for ten records at a time, not for
        <br className="hidden lg:inline" /> everything.
      </>
    ),
  },
  {
    title: "Show the age of data",
    body: (
      <>
        Fast is not the same as fresh. Tell
        <br className="hidden lg:inline" /> people when it was checked.
      </>
    ),
  },
];

export default function LimitsSection() {
  return (
    <section
      id="limits"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#0D0F0A] px-5 pt-[76px] pb-[100px] sm:px-8 lg:min-h-[671.03px] lg:px-[52px] lg:pt-[109.2px] lg:pb-[240px]"
    >
      <Image
        src={`${IMAGE_DIR}/limits-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_45%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8, 10, 8, 0.62) 0%, rgba(8, 10, 8, 0.15) 85%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[17.2px]">
        <h2 className="max-w-[660px] pb-[0.58px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
          Be a good guest, even
          <br />
          before the house is open.
        </h2>
        <p className="max-w-[580px] pb-[0.67px] text-[19px] font-normal leading-[29.44px] text-white">
          No limits, speeds or uptime figures have been set. You can still
          <br className="hidden sm:inline" /> design for them now.
        </p>

        <ul className="grid grid-cols-1 gap-[26px] pt-[26.79px] sm:grid-cols-2 lg:grid-cols-4">
          {LIMIT_RULES.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-[7.4px] border-t-2 border-white pt-[17px]"
            >
              <h3 className="text-[21px] font-bold leading-[27.3px] text-white">
                {item.title}
              </h3>
              <p className="text-[16px] font-normal leading-[24.8px] text-white">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
