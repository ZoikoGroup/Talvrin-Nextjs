import Image from "next/image";
import Link from "next/link";
import { BOLD_ARROW_PATH, IMAGE_DIR } from "./shared";

const AUDIENCES = [
  {
    image: `${IMAGE_DIR}/audience-individual.webp`,
    title: "People researching for themselves",
    body: "You want to check what you read before you believe it.",
    href: "/solutions/individual-investors",
  },
  {
    image: `${IMAGE_DIR}/audience-teams.webp`,
    title: "Analysts and research teams",
    body: (
      <>
        Someone will ask where that number came from. You want
        <br className="hidden sm:inline" /> the answer ready.
      </>
    ),
    href: "/solutions/research-teams",
  },
  {
    image: `${IMAGE_DIR}/audience-professionals.webp`,
    title: "Investment professionals",
    body: (
      <>
        You compare many sources and need to see how old each
        <br className="hidden sm:inline" /> one is.
      </>
    ),
    href: "/solutions/investment-professionals",
  },
  {
    image: `${IMAGE_DIR}/audience-institutions.webp`,
    title: "Institutions",
    body: (
      <>
        You need research that another department can follow and
        <br className="hidden sm:inline" /> question.
      </>
    ),
    href: "/solutions/financial-institutions",
  },
];

export default function AudienceSection() {
  return (
    <section className="w-full bg-white px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[16px] lg:min-h-[57px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Who we have in mind.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            These are the people we design for. They are not a list
            <br className="hidden lg:inline" /> of customers.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          {AUDIENCES.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-[24px] pb-[22px] sm:h-[350px]"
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
                  <b className="inline-flex flex-wrap items-center text-[22px] font-bold leading-[1.2] text-white sm:text-[26px]">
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
