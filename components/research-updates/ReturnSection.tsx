import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR, primaryButton } from "./shared";

export default function ReturnSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a1419] py-16 lg:py-[120px]">
      <Image
        src={`${IMAGE_DIR}/return-analyst-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[70%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#0a1419]/70 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(10,20,25,0.83)_0%,rgba(10,20,25,0.64)_48%,rgba(10,20,25,0.2)_100%)]"
      />
      <Container className="relative">
        <Reveal>
          <h2 className={`${h2Class} text-white`}>Come back your own way.</h2>
          <p className="mt-[16px] max-w-[540px] text-[19px] leading-[1.55] text-[#eef1f4]">
            This page is open to everyone and needs no account. There is no
            newsletter or alert to sign up for. If you want to watch the sources
            behind your own research, that is a separate idea.
          </p>
          <div className="mt-[28px] flex flex-wrap gap-[14px]">
            <Link
              href="/product/monitoring"
              className={`${primaryButton} focus-visible:outline-white`}
            >
              Read about Continuous Monitoring
            </Link>
            <Link
              href="/research/research-library"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Open Research Library
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
