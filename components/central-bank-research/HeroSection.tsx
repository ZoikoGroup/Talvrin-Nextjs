import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, DetailList, IMAGE_DIR } from "./shared";

const details = [
  { label: "Institution", value: "Example Bank of Northland" },
  { label: "Announced", value: "Jun 17, 2026, 14:00" },
  { label: "In force from", value: "Jun 18, 2026" },
  { label: "Source", value: "Statement, paragraph 3" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#17110d] py-16 lg:min-h-[678px] lg:pb-[44px] lg:pt-[110px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:left-[36%]"
      >
        <Image
          src={`${IMAGE_DIR}/hero-stock-exchange.webp`}
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#17110d]/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,#17110d_2%,rgba(23,17,13,0.6)_22%,rgba(23,17,13,0.3)_43%,rgba(23,17,13,0)_74%)]" />
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
          <Reveal className="flex flex-col items-start">
            <p className="text-[16px] font-semibold uppercase leading-[24px] tracking-[0.64px] text-[#f5b83d]">
              Research / Central bank research
            </p>
            <div
              className="mt-[12px] h-[5px] w-[76px] bg-[#6f5bff]"
              aria-hidden="true"
            />
            <h1 className="mt-[22px] max-w-[520px] text-4xl font-bold leading-[1.05] tracking-[-1.2px] text-white sm:text-5xl lg:text-[58px]">
              Follow central-bank decisions back to the source.
            </h1>
            <p className="mt-[20px] max-w-[530px] text-[19px] leading-[1.5] text-[#d5d8ec]">
              Explore official policy events, decisions and communications with
              their timing, instruments, jurisdictions and evidence context
              visible.
            </p>
            <div className="mt-[28px] flex flex-wrap gap-[14px]">
              <Link
                href="#institutions"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore institutions
              </Link>
              <Link
                href="/research/talvrin-methodology"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Review methodology
              </Link>
            </div>
            <p className="mt-[20px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
              This page explains what was decided. It does not predict what
              comes next.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:pt-[172px]">
            <div className="rounded-[16px] bg-white px-[26px] pb-[22px] pt-[24px] shadow-[0px_30px_70px_0px_rgba(10,6,4,0.4)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="violet">Official decision</Badge>
                <Badge>Illustrative</Badge>
              </div>
              <p className="mt-[14px] text-[16px] leading-[24px] text-[#56637a]">
                Target range, percent a year
              </p>
              <p className="mb-[4px] text-[38px] font-bold leading-[1.2] tracking-[-0.4px] text-[#171334]">
                4.00 to 4.25
              </p>
              <DetailList items={details} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
