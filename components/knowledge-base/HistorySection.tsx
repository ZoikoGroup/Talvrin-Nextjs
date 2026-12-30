import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const history = [
  {
    date: "Jun 9, 2026",
    title: "Version 2, changed",
    body: "Step 3 now asks about units as well as place and period.",
  },
  {
    date: "May 14, 2026",
    title: "Version 1, reviewed",
    body: "Checked by an editor. No words were changed.",
  },
  {
    date: "Apr 8, 2026",
    title: "Version 1, corrected",
    body: "A link pointed to the wrong section. Fixed.",
  },
  {
    date: "Mar 18, 2026",
    title: "Version 1, created",
    body: "First edition.",
  },
];

export default function HistorySection() {
  return (
    <section className="bg-[#f6f5fb] py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[395px_minmax(0,1fr)] lg:gap-[56px]">
          <Reveal>
            <h2 className={`${h2Class} text-[#171334]`}>
              Has this
              <br /> guide changed?
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              Guides have versions too. “Reviewed” means somebody checked it.
              “Changed” means the words are different.
            </p>
            <div className="relative mt-[18px] h-[250px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/history-laptop-typing.webp`}
                alt="Person in a blue jacket typing on a laptop"
                fill
                sizes="(min-width: 1024px) 395px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-[16px] bg-white px-6 pb-[26px] pt-[30px] sm:px-[38px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-[18px]">
              <h3 className="text-[23px] font-semibold leading-[32px] text-[#171334]">
                Inspect evidence context
              </h3>
              <Badge>Sample history</Badge>
            </div>
            <ol>
              {history.map((item) => (
                <li
                  key={item.date}
                  className="grid grid-cols-1 gap-x-[20px] border-t border-[#e5e4ea] py-[17px] sm:grid-cols-[110px_minmax(0,1fr)]"
                >
                  <p className="text-[16px] leading-[26px] text-[#56637a]">
                    {item.date}
                  </p>
                  <div>
                    <h4 className="text-[16px] font-semibold leading-[26px] text-[#171334]">
                      {item.title}
                    </h4>
                    <p className="text-[16px] leading-[25px] text-[#56637a]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
