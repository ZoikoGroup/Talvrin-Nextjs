import Image from "next/image";
import Link from "next/link";
import { BOLD_ARROW_PATH, IMAGE_DIR } from "./shared";

const CONNECTIONS = [
  {
    title: "Evidence linked to its source",
    body: "So a claim can be checked, not just read.",
    href: "/product/evidence",
  },
  {
    title: "A clear structure for a research view",
    body: "So the question, sources and doubts stay together.",
    href: "/product/research-workspace",
  },
  {
    title: "A way to review change",
    body: "So an old conclusion does not outlive its facts.",
    href: "/solutions/continuous-monitoring",
  },
  {
    title: "Rights and scope kept in view",
    body: "So you know what may be used, and where.",
    href: "/trust/data-rights",
  },
];

export default function ProductConnectionSection() {
  return (
    <section
      id="product-connection"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[576.97px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[460px] lg:h-[560px]">
          <Image
            src={`${IMAGE_DIR}/product-laptop.webp`}
            alt="Person in a yellow sweater working on a laptop"
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[18px]">
          <h2 className="pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            How the purpose
            <br />
            shapes the product.
          </h2>
          <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Four ideas guide what gets designed. What you can use today depends on
            <br className="hidden lg:inline" /> what has been released.
          </p>

          <ul className="flex flex-col pt-[4px]">
            {CONNECTIONS.map((item) => (
              <li key={item.title} className="border-t border-[#D5D3E4] py-[18px]">
                <Link
                  href={item.href}
                  className="group flex flex-col gap-[3px]"
                >
                  <span className="inline-flex flex-wrap items-center text-[20px] font-bold leading-[1.55] text-[#171334] transition-colors group-hover:text-[#5A43EA]">
                    <span>{item.title}</span>
                    <svg aria-hidden="true" viewBox="0 0 13 9" fill="none" className="ml-[0.35em] inline-block h-[0.5em] w-[0.72em] shrink-0"><path d={BOLD_ARROW_PATH} fill="currentColor" /></svg>
                  </span>
                  <span className="text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                    {item.body}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
