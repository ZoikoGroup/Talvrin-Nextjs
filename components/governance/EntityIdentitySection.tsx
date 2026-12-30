import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const ENTITY_DETAILS = [
  { label: "Public name", value: "Talvrin" },
  { label: "Used by", value: "Zoiko Markets" },
  { label: "Part of", value: "Zoiko Financial Group" },
  { label: "This page covers", value: "How responsibility for Talvrin is meant to work" },
  { label: "Last reviewed", value: "[Confirm]" },
];

export default function EntityIdentitySection() {
  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
        <Reveal>
          <div className="relative h-[400px] sm:h-[480px] lg:h-[520px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/entity-overview.webp`}
              alt="Research engineer working at a multi-screen workstation"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            First, who are we talking about?
          </h2>
          <p className="mt-4 max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            Talvrin is the public name. It is a trading name of Zoiko Markets, a Zoiko Financial
            Group company.
          </p>

          <dl className="mt-6 divide-y divide-[#e8e7f1] border-t border-[#e8e7f1]">
            {ENTITY_DETAILS.map((row) => (
              <div key={row.label} className="flex flex-wrap gap-x-3.5 gap-y-1 py-2.5 text-[15px]">
                <dt className="w-[148px] shrink-0 text-[#56637a]">{row.label}</dt>
                <dd className="flex-1 font-semibold text-[#171334]">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 rounded-[12px] bg-[#fff6e1] px-[22px] pb-[18px] pt-6 text-[16px] leading-[1.55] text-[#171334]">
            This page does not name directors, licenses or regulators. Those details will only
            appear once they have been confirmed.
          </div>

          <div className="mt-3">
            <Link
              href="/about-talvrin"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              About Talvrin →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
