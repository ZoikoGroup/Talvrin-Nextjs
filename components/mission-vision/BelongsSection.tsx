import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

const BELONGS_LINKS = [
  {
    icon: `${IMAGE_DIR}/icon-about.svg`,
    title: "About Talvrin",
    subtitle: "The wider introduction to the company",
    href: "/about-talvrin",
  },
  {
    icon: `${IMAGE_DIR}/icon-governance.svg`,
    title: "Governance",
    subtitle: "How responsibility is meant to work",
    href: "/company/governance",
  },
  {
    icon: `${IMAGE_DIR}/icon-media.svg`,
    title: "Media Inquiries",
    subtitle: "For journalists and editors",
    href: "/company/press-media",
  },
  {
    icon: `${IMAGE_DIR}/icon-careers.svg`,
    title: "Careers",
    subtitle: "If you would like to work on this",
    href: "/careers",
  },
];

export default function BelongsSection() {
  return (
    <section className="w-full bg-white px-5 sm:px-8 lg:px-[52px]">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[600px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Where Talvrin belongs.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Talvrin is a trading name of Zoiko Markets, a Zoiko
            <br className="hidden lg:inline" /> Financial Group company.
          </p>

          <div className="flex flex-col pt-[8px]">
            {BELONGS_LINKS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center gap-[16px] border-t border-[#DCDAEA] py-[13.7px] transition-colors hover:bg-[#F6F5FB]/60"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="h-[28px] w-[28px] shrink-0"
                />
                <span className="flex flex-1 flex-col pl-[6px]">
                  <strong className="text-[16px] font-bold leading-[24.8px] text-[#171334] transition-colors group-hover:text-[#5A43EA]">
                    {item.title}
                  </strong>
                  <span className="text-[15px] font-normal leading-[23.25px] text-[#171334]">
                    {item.subtitle}
                  </span>
                </span>
                <span className="flex w-[20px] shrink-0 items-center">
                  <Image
                    src={`${IMAGE_DIR}/row-arrow.svg`}
                    alt=""
                    width={12}
                    height={8}
                    className="h-[8px] w-[12px]"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[600px]">
          <Image
            src={`${IMAGE_DIR}/belongs-office.webp`}
            alt="Bright shared office with a high-backed chair and people working in the distance"
            fill
            sizes="(max-width: 1024px) 100vw, 686px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
