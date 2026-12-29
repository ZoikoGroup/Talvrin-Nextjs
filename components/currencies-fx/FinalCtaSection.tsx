import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a1030] py-[92px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/markets/currencies-fx/cta-backdrop.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#1e146ecc]"
      />

      <Container className="relative">
        <Reveal className="flex flex-col items-center gap-[18px] text-center">
          <h2 className="max-w-[760px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            Know what a rate means
            <br />
            before you rely on it.
          </h2>

          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            Start with what is covered, then look at how each number is sourced.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[14px] pt-[8px]">
            <Link
              href="#coverage"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-white px-[26px] text-[17px] font-semibold text-[#3f2cbf] transition-colors hover:bg-[#efecff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View market coverage
            </Link>
            <Link
              href="/request-access"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Request Access
            </Link>
          </div>

          <p className="max-w-[620px] text-[14.5px] leading-[1.5] text-[#e3e2f3]">
            Research and intelligence only. No trade execution, FX dealing,
            guaranteed rates or investment advice.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
