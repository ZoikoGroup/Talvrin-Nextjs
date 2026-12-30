import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const risks = [
  {
    title: "Prices can move sharply",
    description:
      "Large moves can happen at any hour, including when other markets are closed.",
  },
  {
    title: "Markets can be manipulated",
    description:
      "Some venues report volume that cannot be verified. Thin trading makes prices easier to push.",
  },
  {
    title: "Data can be incomplete",
    description:
      "Sources go down, change method or publish errors. A clean chart does not prove clean data.",
  },
  {
    title: "Access can be lost",
    description:
      "Holding an asset depends on keys, providers and contracts. Any of them can fail.",
  },
  {
    title: "Rules differ by place",
    description:
      "How an asset is treated can vary by country and change over time. We do not say how the law applies to you.",
  },
  {
    title: "Imitations are common",
    description:
      "Names, symbols and logos can be copied. Check the network and contract identifier.",
  },
];

export default function RiskSection() {
  return (
    <section
      id="risk"
      className="relative overflow-hidden bg-[#08090d] py-[96px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/markets/digital-assets/risk-marble-backdrop.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08091440] to-[#080914c7] to-[38%]"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[72px]">
          <Reveal className="flex flex-col items-start gap-[22px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
              Risks to weigh before you rely on any of this.
            </h2>

            <Link
              href="/legal/data-market-information-terms"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Read the full disclosures
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-[26px]">
            <ul className="grid grid-cols-1 gap-x-[48px] sm:grid-cols-2">
              {risks.map((risk) => (
                <li
                  key={risk.title}
                  className="flex flex-col gap-[5.4px] border-t border-white/[0.28] py-[22px]"
                >
                  <h3 className="text-[20px] font-bold leading-[26px] text-white">
                    {risk.title}
                  </h3>
                  <p className="text-[16px] leading-[24.8px] text-[#d9dbe8]">
                    {risk.description}
                  </p>
                </li>
              ))}
            </ul>

            <p className="flex flex-wrap items-center gap-[8px] text-[16px] leading-[24.8px] text-[#d9dbe8]">
              <span>Nothing here is investment, legal or tax advice.</span>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Wording awaiting legal review
              </span>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
