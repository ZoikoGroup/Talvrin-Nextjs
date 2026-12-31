import Image from "next/image";
import Link from "next/link";
import { ARROW_PATH, IMAGE_DIR } from "./shared";

const FENCE_ITEMS = [
  {
    title: "Seeing it is not owning it",
    body: (
      <>
        Reading, exporting and republishing are
        <br className="hidden lg:inline" /> three separate permissions.
      </>
    ),
    linkLabel: "Data Rights",
    href: "/trust/data-rights",
  },
  {
    title: "Built for is not available in",
    body: (
      <>
        A design can reach many markets
        <br className="hidden lg:inline" /> before any of them is released.
      </>
    ),
    linkLabel: "Data Governance",
    href: "/trust/global-data-governance",
  },
  {
    title: (
      <>
        Its country is not your
        <br className="hidden lg:inline" /> country
      </>
    ),
    body: (
      <>
        Where a source comes from says
        <br className="hidden lg:inline" /> nothing about the rules where you live.
      </>
    ),
    linkLabel: "Compliance Disclosures",
    href: "/trust/compliance-disclosures",
  },
  {
    title: (
      <>
        Private is not the same as
        <br className="hidden lg:inline" /> secure
      </>
    ),
    body: (
      <>
        One is about what is collected. The
        <br className="hidden lg:inline" /> other is about how it is protected.
      </>
    ),
    linkLabel: "Trust Center",
    href: "/trust/trust-center",
  },
];

export default function GovernedScopeSection() {
  return (
    <section
      id="governed-scope"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#101C0E] px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[95.2px] lg:pb-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/governed-scope-bg.webp`}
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
            "linear-gradient(180deg, rgba(8, 20, 8, 0.72) 0%, rgba(8, 20, 8, 0.6) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[17.2px]">
        <h2 className="max-w-[680px] pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
          Every field has a fence.
          <br />
          Know where yours is.
        </h2>
        <p className="max-w-[560px] pb-[0.67px] text-[19px] font-normal leading-[29.44px] text-white">
          These pairs are easy to confuse. Unknown stays unknown until
          <br className="hidden sm:inline" /> someone has checked.
        </p>

        <ul className="grid grid-cols-1 gap-[26px] pt-[26.79px] sm:grid-cols-2 lg:grid-cols-4">
          {FENCE_ITEMS.map((item, idx) => (
            <li
              key={idx}
              className="flex flex-col justify-between gap-[7.4px] border-t-2 border-white pt-[17px]"
            >
              <div className="flex flex-col gap-[7.4px]">
                <h3 className="text-[21px] font-bold leading-[27.3px] text-white">
                  {item.title}
                </h3>
                <p className="text-[16px] font-normal leading-[24.8px] text-white">
                  {item.body}
                </p>
              </div>
              <Link
                href={item.href}
                className="inline-flex w-fit items-center pt-[13.7px] pb-[9.9px] text-[16px] font-semibold leading-[1.55] text-[#CFC6FF] transition-opacity hover:opacity-80"
              >
                {item.linkLabel}
                <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className="ml-[0.35em] inline-block h-[8px] w-[12px] shrink-0"><path d={ARROW_PATH} fill="currentColor" /></svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
