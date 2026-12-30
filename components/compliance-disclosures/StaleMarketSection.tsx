import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const STALE_POINTS = [
  {
    title: "It may be delayed",
    body: "The time shown is the time of the figure, not the time you opened the page.",
  },
  {
    title: "It may be incomplete",
    body: "Some places, products and periods are not covered.",
  },
  {
    title: "It may be corrected",
    body: "Publishers revise their data, sometimes long after.",
  },
  {
    title: "The past is only the past",
    body: "Earlier results do not tell you what comes next.",
  },
];

export default function StaleMarketSection() {
  return (
    <section id="stale-market" className="bg-white py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[56px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Market information
              <br />
              goes stale.
            </h2>
            <p className="mt-[18px] max-w-[540px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Like the tide, a figure moves after you look at it. Do not assume a number is live,
              complete or right unless the page says so.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative h-[280px] sm:h-[320px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/stale-market.webp`}
                alt="Analyst marking revisions beside a laptop and notebook"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <dl className="mt-[52px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STALE_POINTS.map((point) => (
              <div key={point.title}>
                <dt className="text-[19px] font-bold leading-[1.55] text-[#171334]">
                  {point.title}
                </dt>
                <dd className="mt-1.5 text-[16px] leading-[1.55] text-[#46566d]">{point.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
