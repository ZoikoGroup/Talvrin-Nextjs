import Image from "next/image";
import Link from "next/link";
import { BOLD_ARROW_PATH, IMAGE_DIR } from "./shared";

const PATHS = [
  {
    image: `${IMAGE_DIR}/path-data.webp`,
    title: "I want to understand the data",
    body: "Start with five objects and how they connect.",
    href: "#concepts",
  },
  {
    image: `${IMAGE_DIR}/path-comparing.webp`,
    title: "I am comparing tools",
    body: (
      <>
        Check the record, the dates and what happens when things
        <br className="hidden sm:inline" /> fail.
      </>
    ),
    href: "#record",
  },
  {
    image: `${IMAGE_DIR}/path-building.webp`,
    title: "I will build something later",
    body: "Follow what should happen from question to answer.",
    href: "#request",
  },
  {
    image: `${IMAGE_DIR}/path-rights.webp`,
    title: "I need to know what is allowed",
    body: "Seeing data and reusing data are different permissions.",
    href: "#data-rights",
  },
];

export default function PathsSection() {
  return (
    <section
      id="paths"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[16px] lg:min-h-[57px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Where are you starting from?
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Four common reasons to be here. Each one goes straight
            <br className="hidden lg:inline" /> to the part that helps.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {PATHS.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group relative flex h-[280px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-[24px] pb-[22px] sm:h-[320px]"
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 609px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10, 16, 48, 0) 42%, rgba(10, 16, 48, 0.66) 70%, rgba(10, 16, 48, 0.92) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-[2px]">
                  <b className="inline-flex flex-wrap items-center text-[22px] font-bold leading-[1.2] text-white sm:text-[25px]">
                    <span>{item.title}</span>
                    <svg aria-hidden="true" viewBox="0 0 13 9" fill="none" className="ml-[0.35em] inline-block h-[0.52em] w-[0.75em] shrink-0"><path d={BOLD_ARROW_PATH} fill="currentColor" /></svg>
                  </b>
                  <span className="max-w-[460px] text-[17px] font-normal leading-[26.34px] text-[#F0EFF9]">
                    {item.body}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
