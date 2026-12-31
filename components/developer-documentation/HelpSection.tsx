import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

const HELP_LINKS = [
  {
    icon: `${IMAGE_DIR}/help-unclear.svg`,
    title: "Something here is unclear or wrong",
    subtitle: "Go to the Help Center",
    href: "/support/help-center",
  },
  {
    icon: `${IMAGE_DIR}/help-security.svg`,
    title: "I noticed a security problem",
    subtitle: "Please do not test it further",
    href: "/security-contact",
  },
  {
    icon: `${IMAGE_DIR}/help-rights.svg`,
    title: "I have a question about data rights",
    subtitle: "Ask before you copy",
    href: "/trust/data-rights",
  },
  {
    icon: `${IMAGE_DIR}/help-guide.svg`,
    title: "I need a guide, not a reference",
    subtitle: "Try the Knowledge Base",
    href: "/resources/knowledge-base",
  },
];

export default function HelpSection() {
  return (
    <section
      id="help"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[100px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[536.48px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[56px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Found a mistake on this page?
          </h2>
          <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Tell the right people. A clear description helps more than a long one.
          </p>

          <div className="flex flex-col pt-[4px]">
            {HELP_LINKS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex items-center gap-[16px] border-t border-[#DCDAEA] py-[17.4px] transition-colors hover:bg-white/50"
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

          <p className="pt-[3.4px] text-[16px] font-normal leading-[24.8px] text-[#46566D]">
            Leave out keys, passwords and real customer data, even in screenshots. Contact details and
            <br className="hidden lg:inline" /> reply times have not been confirmed.
          </p>
        </div>

        <div className="relative h-[360px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[440px] lg:h-[536.48px]">
          <Image
            src={`${IMAGE_DIR}/help-keyboard.webp`}
            alt="Hands typing on a laptop keyboard"
            fill
            sizes="(max-width: 1024px) 100vw, 493px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
