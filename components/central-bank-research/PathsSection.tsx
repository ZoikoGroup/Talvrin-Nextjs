import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { IMAGE_DIR, SectionIntro } from "./shared";

const paths = [
  {
    title: "Read a decision",
    body: "What was announced, in the bank’s own terms",
    href: "#decisions",
    image: "path-read-decision",
  },
  {
    title: "Understand the institution",
    body: "Who it is and what it is responsible for",
    href: "#profile",
    image: "path-understand-institution",
  },
  {
    title: "Check the calendar",
    body: "When meetings are planned, moved or canceled",
    href: "#calendar",
    image: "path-check-calendar",
  },
  {
    title: "Open the documents",
    body: "Statements, minutes, speeches and reports",
    href: "#documents",
    image: "path-open-documents",
  },
  {
    title: "Compare the tools",
    body: "Different banks use different instruments",
    href: "#tools",
    image: "path-compare-tools",
  },
  {
    title: "Look back in time",
    body: "How one instrument moved, and where records are missing",
    href: "#history",
    image: "path-look-back",
  },
];

export default function PathsSection() {
  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <SectionIntro title="Six ways into a policy decision.">
          Start with whatever brought you here: a date, a document or a number
          you heard on the news.
        </SectionIntro>

        <ul className="mt-[40px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((path, idx) => (
            <Reveal as="li" key={path.title} delay={(idx % 3) * 0.06}>
              <Link
                href={path.href}
                className="group relative flex h-[310px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#0a1131] p-[24px] pb-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
              >
                <Image
                  src={`${IMAGE_DIR}/${path.image}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0)_40%,rgba(10,17,49,0.57)_65%,rgba(10,17,49,0.93)_100%)]"
                />
                <span className="relative text-[22px] font-semibold leading-[1.4] text-white">
                  {path.title} <span aria-hidden="true">→</span>
                </span>
                <span className="relative text-[16px] leading-[25px] text-[#dfe1f1]">
                  {path.body}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <p className="mt-[26px] text-[16px] leading-[25px] text-[#56637a]">
          You will not find “hawkish” or “dovish” scores here, or tips on what
          to trade.
        </p>
      </Container>
    </section>
  );
}
