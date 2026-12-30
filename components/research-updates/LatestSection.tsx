import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, SectionIntro } from "@/components/central-bank-research/shared";
import { IMAGE_DIR, labelTone, type Label } from "./shared";

const updates: {
  label: Label;
  date: string;
  title: string;
  body: string;
  image: string;
}[] = [
  {
    label: "Updated",
    date: "Jun 18, 2026",
    title: "Reading a central bank statement",
    body: "A new section on minutes was added.",
    image: "latest-banking-hall",
  },
  {
    label: "New",
    date: "Jun 11, 2026",
    title: "What a filing date tells you",
    body: "First version.",
    image: "latest-purple-facade",
  },
  {
    label: "Reviewed",
    date: "Jun 3, 2026",
    title: "How trading venues differ",
    body: "Checked again. Nothing needed to change.",
    image: "latest-city-crossing",
  },
  {
    label: "Retracted",
    date: "May 27, 2026",
    title: "Estimated bond volumes, March",
    body: "The source withdrew its data.",
    image: "latest-stranded-boats",
  },
];

export default function LatestSection() {
  return (
    <section id="latest" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
      <Container>
        <SectionIntro title="Latest updates">
          Newest change first. Fixing a comma does not count, so an article
          cannot climb back to the top without a real reason.
        </SectionIntro>

        <div className="mt-[40px] grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,642fr)_minmax(0,551fr)] lg:gap-[47px]">
          <Reveal className="relative flex min-h-[440px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#0a1131] p-6 sm:p-[38px] sm:pb-[32px] lg:min-h-[516px]">
            <Image
              src={`${IMAGE_DIR}/latest-featured-analyst.webp`}
              alt="Analyst working at a row of monitors"
              fill
              sizes="(min-width: 1024px) 642px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0)_40%,rgba(10,17,49,0.6)_64%,rgba(10,17,49,0.94)_100%)]"
            />
            <div className="relative">
              <div className="flex flex-wrap gap-[14px]">
                <Badge>Corrected</Badge>
                <Badge>Sample entry</Badge>
              </div>
              <h3 className="mt-[14px] text-[26px] font-semibold leading-[1.15] text-white sm:text-[31px]">
                How shop prices are counted in two cities
              </h3>
              <p className="mt-[8px] max-w-[500px] text-[16px] leading-[25px] text-[#eceaf6]">
                One figure changed after the statistics office revised its
                table. First published May 12, corrected June 24, 2026.
              </p>
              <Link
                href="#what-changed"
                className="mt-[14px] inline-block text-[16px] font-semibold leading-[26px] text-white hover:underline"
              >
                See what changed <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <Reveal as="div" delay={0.1}>
            <ul>
              {updates.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-[20px] border-t border-[#dcdaea] py-[18px] sm:grid-cols-[121px_minmax(0,1fr)]"
                >
                  <div className="relative h-[92px] overflow-hidden rounded-[10px]">
                    <Image
                      src={`${IMAGE_DIR}/${item.image}.webp`}
                      alt=""
                      fill
                      sizes="121px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1">
                      <Badge tone={labelTone[item.label]}>{item.label}</Badge>
                      <span className="text-[15px] text-[#56637a]">
                        {item.date}
                      </span>
                    </div>
                    <h3 className="mt-[5px] text-[18px] font-semibold leading-[25px] text-[#171334]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[23px] text-[#56637a]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <p className="mt-[26px] text-[16px] leading-[25px] text-[#56637a]">
          These entries are samples. No Talvrin research updates have been
          published yet.
        </p>
      </Container>
    </section>
  );
}
