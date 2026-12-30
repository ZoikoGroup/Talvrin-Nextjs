import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  DetailList,
  h2Class,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./shared";

const details = [
  { label: "First published", value: "May 12, 2026" },
  { label: "Last updated", value: "Jun 2, 2026" },
  { label: "Corrected", value: "Jun 24, 2026" },
  { label: "Version", value: "3, current" },
  { label: "Topic", value: "Macro" },
];

export default function ArticleSection() {
  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,490fr)_minmax(0,686fr)] lg:gap-[64px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              One article, one home.
            </h2>
            <p className="mb-[24px] mt-[16px] text-[19px] leading-[1.5] text-[#46566d]">
              An update never creates a second copy. It points to the same
              article, which always opens at its latest version.
            </p>
            <DetailList items={details} />
            <div className="mt-[16px]">
              <Badge tone="outline">Article page not yet published</Badge>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#0a1131] p-6 sm:p-[38px] sm:pb-[34px] lg:min-h-[520px]"
          >
            <Image
              src={`${IMAGE_DIR}/article-designer-screens.webp`}
              alt="Person working at a drawing tablet beside a large monitor"
              fill
              sizes="(min-width: 1024px) 686px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0.05)_0%,rgba(10,17,49,0.25)_45%,rgba(10,17,49,0.7)_78%,rgba(10,17,49,0.88)_100%)]"
            />
            <div className="relative">
              <Badge>Illustrative article</Badge>
              <h3 className="mt-[14px] text-[26px] font-semibold leading-[1.15] text-white sm:text-[32px]">
                How shop prices are counted in two cities
              </h3>
              <p className="mt-[8px] max-w-[520px] text-[16px] leading-[25px] text-[#eceaf6]">
                Two cities, two baskets of goods, one question. What the figures
                cover, and what they leave out.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
