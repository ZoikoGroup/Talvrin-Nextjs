import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function EndCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#171334] py-20 lg:py-[96px]">
      <Image
        src={`${IMAGE_DIR}/end-cta-library.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a1030f5] from-[44%] via-[#0a1030bf] via-[68%] to-[#0a103047]"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[560px]">
          <h2 className="text-[36px] font-bold leading-[1.08] tracking-[-0.92px] text-white sm:text-[42px] lg:text-[46px]">
            Bring a question.
            <br />
            Leave with a trail.
          </h2>
          <p className="mt-4 max-w-[500px] text-[18px] leading-[1.55] text-[#d5d8ec] sm:text-[19px]">
            Start with the four steps, then try them on something you read today.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#workflow"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#5a43ea] px-[22px] py-3 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#6d59ff]"
            >
              See how research works
            </a>
            <Link
              href="/resources/documentation"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-white/40 px-[22px] py-3 text-[15.5px] font-semibold text-white transition-colors hover:border-white/75 hover:bg-white/10"
            >
              Browse researcher resources
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
