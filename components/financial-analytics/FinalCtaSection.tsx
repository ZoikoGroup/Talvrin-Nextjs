import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#0a1030] py-[92px]">
      <Image
        src="/images/product/financial-analytics/cta-city-backdrop.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#2a1c8cc2]"
      />

      <Container className="relative">
        <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-[17.3px] text-center">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            Form your view with the evidence in front of you.
          </h2>

          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            See how source-linked analytics could fit your research.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[14px] pt-[8.7px]">
            <Link
              href="/request-access"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-white px-[26px] text-[17px] font-semibold text-[#3f2cbf] transition-colors hover:bg-[#f3f1ff]"
            >
              Request Access
            </Link>
            <Link
              href="#analysis"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Try the illustrative preview
            </Link>
          </div>

          <p className="max-w-[640px] text-[14.5px] leading-[1.5] text-[#dfe1f2]">
            Talvrin provides research and intelligence. It does not provide
            investment advice, trade execution or guaranteed outcomes.
            AI-assisted output may contain errors and should be checked against
            the source.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
