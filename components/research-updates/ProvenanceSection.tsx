import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  h2Class,
  type Tone,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./shared";

const roles: { title: string; body: string; tag: string; tone: Tone }[] = [
  {
    title: "The source",
    body: "Example Statistics Office, consumer prices, table 2, revised June 22, 2026. Public.",
    tag: "Evidence",
    tone: "green",
  },
  {
    title: "The editor",
    body: "Compared both tables, changed one figure and wrote the notice.",
    tag: "Our work",
    tone: "violet",
  },
  {
    title: "AI assistance",
    body: "Helped spot that the table had changed. It did not decide or write the correction.",
    tag: "Not evidence",
    tone: "amber",
  },
];

export default function ProvenanceSection() {
  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[490px_minmax(0,1fr)] lg:gap-[64px]">
          <Reveal className="relative h-[400px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[560px]">
            <Image
              src={`${IMAGE_DIR}/provenance-colleagues-desk.webp`}
              alt="Two colleagues reviewing work on a computer"
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={`${h2Class} text-[#171334]`}>
              Who says so, and who checked?
            </h2>
            <p className="mt-[16px] text-[19px] leading-[1.5] text-[#46566d]">
              Behind each change there is a source, a person who edited and
              sometimes a tool that helped. They are listed separately.
            </p>
            <ul className="mt-[24px] flex flex-col gap-[12px]">
              {roles.map((item) => (
                <li
                  key={item.title}
                  className="rounded-[14px] bg-[#f6f5fb] px-[26px] py-[22px]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[18px] font-semibold leading-[28px] text-[#171334]">
                      {item.title}
                    </h3>
                    <Badge tone={item.tone}>{item.tag}</Badge>
                  </div>
                  <p className="mt-[5px] text-[16px] leading-[25px] text-[#56637a]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-[20px] flex flex-wrap items-center justify-between gap-3">
              <Badge>Illustrative</Badge>
              <Link
                href="/trust/evidence-standards"
                className="text-[16px] font-semibold text-[#5a43ea] hover:underline"
              >
                Read the evidence standards <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
