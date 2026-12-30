import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/central-bank-research/shared";
import { IMAGE_DIR, topics, type Topic } from "./data";

export default function TopicsSection({
  onPick,
}: {
  onPick: (topic: Topic) => void;
}) {
  return (
    <section id="topics" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
      <Container>
        <SectionIntro title="What are you trying to do?">
          Topics follow the work, not the menu. Pick the one that sounds like
          your problem.
        </SectionIntro>

        <ul className="mt-[40px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, idx) => (
            <Reveal
              as="li"
              key={topic.name}
              delay={(idx % 4) * 0.05}
              className={clsx(idx === 0 && "sm:col-span-2")}
            >
              <Link
                href="#guides"
                onClick={() => onPick(topic.name)}
                className="group relative flex h-[250px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#0a1131] p-[24px] pb-[21px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
              >
                <Image
                  src={`${IMAGE_DIR}/${topic.image}.webp`}
                  alt=""
                  fill
                  sizes={
                    idx === 0
                      ? "(min-width: 1024px) 612px, 100vw"
                      : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0)_40%,rgba(10,17,49,0.58)_65%,rgba(10,17,49,0.93)_100%)]"
                />
                <span className="relative text-[21px] font-semibold leading-[25px] text-white">
                  {topic.title}
                  <span aria-hidden="true">{"\u00a0→"}</span>
                </span>
                <span className="relative text-[16px] leading-[25px] text-[#dfe1f1]">
                  {topic.body}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
