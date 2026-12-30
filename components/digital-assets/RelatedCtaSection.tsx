import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const relatedItems = [
  {
    title: "Currencies & FX →",
    description: "See how exchange rates are read, timed and sourced.",
    href: "/markets/currencies-fx",
    image: "/images/markets/digital-assets/related-currencies-fx.webp",
    alt: "Amsterdam waterfront houses",
  },
  {
    title: "Central Bank Research →",
    description: "Read policy decisions at their source.",
    href: "/markets/central-banks",
    image: "/images/markets/digital-assets/related-central-banks.webp",
    alt: "Central bank hall architecture",
  },
  {
    title: "Source Verification →",
    description: "Learn how evidence is checked before it is used.",
    href: "/product/evidence",
    image: "/images/markets/digital-assets/related-source-verification.webp",
    alt: "Hand signing a verification document",
  },
  {
    title: "About Talvrin →",
    description: "Meet the company behind the research.",
    href: "/about-talvrin",
    image: "/images/markets/digital-assets/related-about-talvrin.webp",
    alt: "Talvrin conference room",
  },
];

export default function RelatedCtaSection() {
  return (
    <section className="bg-white py-[96px]">
      <Container>
        <Reveal>
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Keep the research going
          </h2>
        </Reveal>

        <div className="mt-[34px] grid grid-cols-1 gap-[20px] pb-[54px] sm:grid-cols-2 lg:grid-cols-4">
          {relatedItems.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.05}>
              <Link href={item.href} className="group flex flex-col gap-[4.4px]">
                <div className="relative h-[230px] w-full overflow-hidden rounded-[16px] bg-[#171334]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 295px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="pt-[11.6px] text-[20px] font-bold leading-[26px] text-[#171334] transition-colors group-hover:text-[#5a43ea]">
                  {item.title}
                </h3>
                <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                  {item.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={0.1}
          className="flex flex-wrap items-center justify-between gap-[28px] border-t border-[#dcdaea] pt-[56px]"
        >
          <div className="max-w-[620px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Start with the evidence.
            </h2>
            <p className="mt-[12px] text-[19px] leading-[1.5] text-[#46566d]">
              Look through the research, or see how each number is sourced
              first.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[14px]">
            <Link
              href="#research-library"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
            >
              Explore digital-asset research
            </Link>
            <Link
              href="#methodology"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-[#b9bfd0] bg-white px-[26px] text-[17px] font-semibold text-[#171334] transition-colors hover:bg-[#efecff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
            >
              Review methodology
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
