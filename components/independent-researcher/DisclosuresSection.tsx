import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const DISCLOSURE_ITEMS = [
  {
    icon: `${IMAGE_DIR}/disclosure-corrections.svg`,
    title: "Corrections stay visible",
    body: "A changed record keeps its earlier version, the reason and the date.",
  },
  {
    icon: `${IMAGE_DIR}/disclosure-attribution.svg`,
    title: "Other people’s work stays theirs",
    body: "We link to the original. Rights and licenses may limit what can be shown.",
  },
  {
    icon: `${IMAGE_DIR}/disclosure-paid.svg`,
    title: "Paid work should say so",
    body: "Commissioned research should be labeled, so you can tell it from independent work.",
  },
  {
    icon: `${IMAGE_DIR}/disclosure-disclaimer.svg`,
    title: "No guarantee, and no advice",
    body: "Sources can be wrong or late. Nothing here is investment, legal or tax advice.",
  },
];

export default function DisclosuresSection() {
  return (
    <section id="disclosures" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[64px]">
        <Reveal>
          <div className="relative h-[420px] sm:h-[540px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/disclosures-laptop.webp`}
              alt="Man typing on a laptop at an outdoor wooden table"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            What we owe you, and
            <br />
            what we cannot promise.
          </h2>

          <dl className="mt-6 divide-y divide-[#d9d6ea] border-t border-[#d9d6ea]">
            {DISCLOSURE_ITEMS.map((item) => (
              <div key={item.title} className="flex items-start gap-8 py-[18px]">
                <Image
                  src={item.icon}
                  alt=""
                  width={30}
                  height={30}
                  className="mt-0.5 size-[30px] shrink-0"
                />
                <div>
                  <dt className="text-[19px] font-bold leading-[1.55] text-[#171334]">
                    {item.title}
                  </dt>
                  <dd className="mt-0.5 text-[16px] leading-[1.55] text-[#46566d]">{item.body}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-4">
            <Link
              href="/legal/data-market-information-terms"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              Read the compliance disclosures →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
