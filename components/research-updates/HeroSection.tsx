import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, DetailList } from "@/components/central-bank-research/shared";
import { IMAGE_DIR, primaryButton } from "./shared";

const details = [
  { label: "First published", value: "May 12, 2026" },
  { label: "Corrected", value: "Jun 24, 2026" },
  { label: "Changed", value: "One figure, 2.4% to 2.1%" },
  { label: "Version", value: "3" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#efefef] py-16 lg:min-h-[677px] lg:pb-[44px] lg:pt-[113px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:left-[36%]"
      >
        <Image
          src={`${IMAGE_DIR}/hero-open-magazine.webp`}
          alt=""
          fill
          preload
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#efefef]/85 lg:bg-transparent lg:bg-[linear-gradient(90deg,#efefef_0%,rgba(239,239,239,0.4)_16%,rgba(239,239,239,0)_36%)]" />
      </div>

      <Container className="relative">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
          <Reveal className="flex flex-col items-start">
            <p className="text-[16px] font-semibold uppercase leading-[24px] tracking-[0.64px] text-[#5a43ea]">
              Research / Research updates
            </p>
            <div
              className="mt-[12px] h-[5px] w-[76px] bg-[#6f5bff]"
              aria-hidden="true"
            />
            <h1 className="mt-[22px] max-w-[450px] text-4xl font-bold leading-[1.05] tracking-[-1.2px] text-[#171334] sm:text-5xl lg:text-[58px]">
              Follow what changes in Talvrin research.
            </h1>
            <p className="mt-[20px] max-w-[530px] text-[19px] leading-[1.5] text-[#46566d]">
              Discover new research, substantive updates and corrections with
              the original publication, source context and date in view.
            </p>
            <div className="mt-[28px] flex flex-wrap gap-[14px]">
              <Link
                href="#latest"
                className={`${primaryButton} focus-visible:outline-[#3f2cbf]`}
              >
                Browse latest updates
              </Link>
              <Link
                href="/research/research-library"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-[#c4c2d6] bg-white px-[26px] text-[17px] font-semibold text-[#171334] transition-colors hover:bg-[#f6f5fb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
              >
                Open Research Library
              </Link>
            </div>
            <p className="mt-[20px] max-w-[530px] text-[14.5px] leading-[1.5] text-[#46566d]">
              Changes to published research only. Not market news, price alerts
              or company announcements.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:pt-[171px]">
            <div className="rounded-[16px] bg-white px-[26px] pb-[22px] pt-[24px] shadow-[0px_24px_60px_0px_rgba(23,19,52,0.28)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge>Corrected</Badge>
                <Badge>Illustrative</Badge>
              </div>
              <h2 className="mb-[12px] mt-[15px] text-[20px] font-semibold leading-[26px] text-[#171334]">
                How shop prices are counted in two cities
              </h2>
              <DetailList items={details} />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
