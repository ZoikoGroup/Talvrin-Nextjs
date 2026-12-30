import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function EndCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#171334] py-24 lg:py-[124px]">
      <Image
        src={`${IMAGE_DIR}/end-cta-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a1030e0] from-25% to-[#0a10304d] to-80%"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[640px]">
          <h2 className="text-[40px] font-bold leading-[1.1] tracking-[-1.12px] text-white sm:text-[48px] lg:text-[56px] lg:leading-[61.59px]">
            Not sure which
            <br />
            rule applies? Ask
            <br />
            before you act.
          </h2>
          <p className="mt-4 max-w-[520px] text-[18px] leading-[1.5] text-white sm:text-[19px]">
            Start with the document that governs your question.
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href="/company/legal"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
            >
              Legal &amp; Policies
            </Link>
            <a
              href="#inquiries"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Choose an inquiry route
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
