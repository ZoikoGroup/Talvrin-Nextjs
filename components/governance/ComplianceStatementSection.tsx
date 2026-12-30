import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function ComplianceStatementSection() {
  return (
    <section
      id="compliance"
      className="relative overflow-hidden bg-[#1c2f38] py-24 lg:py-[120px]"
    >
      <Image
        src={`${IMAGE_DIR}/compliance-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-scale-x-100 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a1622e0] from-[20%] via-[#0a162273] via-[60%] to-[#0a162226]"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[700px]">
          <p className="text-[32px] font-medium leading-[1.28] tracking-[-0.44px] text-white sm:text-[40px] lg:text-[44px] lg:leading-[56.31px]">
            Talvrin offers research and market intelligence. It does not carry out trades, and it
            does not tell you what to buy.
          </p>
          <p className="mt-5 text-[18px] leading-[1.55] text-white">
            Which company, which rules and which places: that belongs in the disclosures, in exact
            words. We make no claim about regulatory status here.
          </p>

          <div className="mt-6">
            <Link
              href="/trust/compliance-disclosures"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Open Compliance Disclosures
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
