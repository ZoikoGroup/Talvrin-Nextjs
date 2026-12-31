import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const DRIFT_ITEMS = [
  {
    title: "Sources are scattered",
    body: (
      <>
        One question can lead to filings, statistics, news
        <br className="hidden lg:inline" /> and rules, each kept somewhere different.
      </>
    ),
  },
  {
    title: "Information keeps changing",
    body: (
      <>
        A figure can be right in March and revised in June.
        <br className="hidden lg:inline" /> The old one often stays in the report.
      </>
    ),
  },
  {
    title: "Meaning depends on context",
    body: (
      <>
        The same number says something different in
        <br className="hidden lg:inline" /> another country, period or set of rules.
      </>
    ),
  },
];

export default function DriftSection() {
  return (
    <section className="w-full bg-white px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[24px] lg:min-h-[96.78px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-[64px]">
          <h2 className="self-end pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Facts drift away from
            <br />
            where they started.
          </h2>
          <p className="self-end text-[19px] font-normal leading-[1.5] text-[#46566D]">
            A number gets quoted, then quoted again. Soon nobody
            <br className="hidden lg:inline" /> remembers who said it first, or when. That is the problem
            <br className="hidden lg:inline" /> behind Talvrin.
          </p>
        </div>

        <div className="relative h-[240px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[340px]">
          <Image
            src={`${IMAGE_DIR}/drift-boats.webp`}
            alt="Two old boats stranded on a beach at dusk"
            fill
            sizes="(max-width: 1280px) 100vw, 1240px"
            className="object-cover"
          />
        </div>

        <ul className="grid grid-cols-1 gap-[36px] md:grid-cols-3">
          {DRIFT_ITEMS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-[8px] border-t-[3px] border-[#6F5BFF] pt-[19px]"
            >
              <h3 className="pb-[0.89px] text-[23px] font-bold leading-[1.3] text-[#171334]">
                {item.title}
              </h3>
              <p className="text-[17px] font-normal leading-[26.34px] text-[#46566D]">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
