import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const TOPICS = [
  {
    title: "Macro & Economics →",
    description: "Prices, jobs and growth.",
    href: "/markets/macro-economics",
    image: `${IMAGE_DIR}/topic-macro.webp`,
    alt: "City skyline representing macroeconomic research",
  },
  {
    title: "Policy & Regulation →",
    description: "Rules, and the consultations behind them.",
    href: "/markets/regulators",
    image: `${IMAGE_DIR}/topic-policy.webp`,
    alt: "Historic civic architecture representing regulatory policy",
  },
  {
    title: "Digital Assets →",
    description: "Coins, tokens and stablecoins.",
    href: "/markets/digital-assets",
    image: `${IMAGE_DIR}/topic-digital-assets.webp`,
    alt: "Physical bitcoin coin resting on currency notes",
  },
  {
    title: "Central Banks →",
    description: "Decisions, at their source.",
    href: "/markets/central-banks",
    image: `${IMAGE_DIR}/topic-central-banks.webp`,
    alt: "Modern institutional tower for central bank research",
  },
  {
    title: "Financial Analytics →",
    description: "Company figures and how they are worked out.",
    href: "/product/financial-analytics",
    image: `${IMAGE_DIR}/topic-financial-analytics.webp`,
    alt: "Analyst reviewing financial charts and calculator on a desk",
  },
  {
    title: "Currencies & FX →",
    description: "How rates are read and timed.",
    href: "/markets/currencies-fx",
    image: `${IMAGE_DIR}/topic-currencies-fx.webp`,
    alt: "Close-up of stacked metallic coins for foreign exchange",
  },
];

export default function TopicsSection() {
  return (
    <section id="topics" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Find a subject worth following.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Topics link to their pages on this site. We will show how many studies each one holds
              once there are approved studies to count.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic, idx) => (
            <Reveal key={topic.title} delay={0.04 * idx}>
              <Link
                href={topic.href}
                className="group relative flex h-[270px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-7 py-6"
              >
                <Image
                  src={topic.image}
                  alt={topic.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
                />
                <div className="relative z-10">
                  <h3 className="text-[22px] sm:text-[24px] font-bold leading-[1.2] text-white">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-[15.5px] leading-[1.5] text-[#e3e2f3]">
                    {topic.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
