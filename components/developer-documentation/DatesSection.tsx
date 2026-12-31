import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const DATE_RULES = [
  {
    title: "Keep every date separate",
    body: "Published, in force, checked and saved are four different days.",
  },
  {
    title: "Write the time zone down",
    body: "Store UTC, and keep the local time the publisher used.",
  },
  {
    title: "Never mix units",
    body: "Convert only when you know the rule, and note that you did.",
  },
  {
    title: "Zero is a value",
    body: "It means someone measured and found none.",
  },
  {
    title: "Empty is not zero",
    body: "Say why it is empty: not stated, not covered or not reachable.",
  },
];

export default function DatesSection() {
  return (
    <section
      id="dates"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[597.27px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[580px]">
          <Image
            src={`${IMAGE_DIR}/dates-clock.webp`}
            alt="Black alarm clock on a white background"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className="pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Dates, units and the
            <br />
            meaning of nothing.
          </h2>
          <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Most data mistakes are small ones. These five rules prevent many of them.
          </p>

          <ul className="flex flex-col pt-[2px]">
            {DATE_RULES.map((rule) => (
              <li
                key={rule.title}
                className="flex flex-col gap-[2px] border-t border-[#D5D3E4] py-[14px]"
              >
                <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                  {rule.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                  {rule.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
