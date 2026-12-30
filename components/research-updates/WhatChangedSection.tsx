import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, SectionIntro } from "@/components/central-bank-research/shared";

const notes = [
  {
    title: "What changed",
    body: "One figure, the annual price rise in City B.",
  },
  {
    title: "Why",
    body: "The statistics office replaced its table on June 22.",
  },
  {
    title: "What it affects",
    body: "The comparison in section 2. The method did not change.",
  },
  { title: "Checked by", body: "An editor, on June 24, 2026." },
];

export default function WhatChangedSection() {
  return (
    <section
      id="what-changed"
      className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
    >
      <Container>
        <SectionIntro title="Before, after and why.">
          A reader who saw the first version should be able to tell what is
          different in ten seconds.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[36px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[16px] border border-[#dcdaea] bg-white md:grid-cols-2">
            <div className="bg-[#efedf9] px-6 py-[34px] sm:px-[34px]">
              <p className="flex min-h-[28px] items-center text-[16px] text-[#56637a]">
                Version 2, from June 2, 2026
              </p>
              <p className="mt-[10px] text-[21px] font-semibold leading-[38px] text-[#171334] lg:text-[24px]">
                “Prices in City B rose{" "}
                <del className="rounded-[6px] bg-[#ffe3df] px-[7px] py-[2px] decoration-2">
                  2.4%
                </del>{" "}
                over the year.”
              </p>
            </div>
            <div className="px-6 py-[34px] sm:px-[34px]">
              <div className="flex min-h-[28px] flex-wrap items-center justify-between gap-2">
                <p className="text-[16px] text-[#56637a]">
                  Version 3, from June 24, 2026
                </p>
                <Badge>Illustrative</Badge>
              </div>
              <p className="mt-[10px] text-[21px] font-semibold leading-[38px] text-[#171334] lg:text-[24px]">
                “Prices in City B rose{" "}
                <ins className="rounded-[6px] bg-[#dcf5e4] px-[7px] py-[2px] no-underline">
                  2.1%
                </ins>{" "}
                over the year.”
              </p>
            </div>
          </div>

          <dl className="mt-[36px] grid grid-cols-1 gap-x-[36px] gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {notes.map((item) => (
              <div key={item.title}>
                <dt className="text-[18px] font-semibold leading-[28px] text-[#171334]">
                  {item.title}
                </dt>
                <dd className="mt-[4px] text-[16px] leading-[25px] text-[#56637a]">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
