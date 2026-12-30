import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type ChipVariant = "deep" | "supported" | "beta" | "outline";

const chipStyles: Record<ChipVariant, string> = {
  deep: "bg-[#5a43ea] text-white",
  supported: "bg-[#e7e2ff] text-[#3f2cbf]",
  beta: "bg-[#fff0d2] text-[#7a4b00]",
  outline:
    "bg-white text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]",
};

const tiles: {
  chip: string;
  variant: ChipVariant;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  spanClass: string;
}[] = [
  {
    chip: "Deep Coverage",
    variant: "deep",
    title: "Government bonds",
    subtitle: "U.S. Treasuries and U.K. Gilts",
    description:
      "The deepest research coverage, with source history for the named markets.",
    image: "/images/product/financial-analytics/coverage-government-bonds.webp",
    alt: "Hands signing and reviewing contract documents over currency",
    spanClass: "lg:col-span-7",
  },
  {
    chip: "Supported",
    variant: "supported",
    title: "Listed companies",
    subtitle: "U.S. Equities",
    description: "Supported, but narrower than Deep Coverage.",
    image: "/images/product/financial-analytics/coverage-listed-companies.webp",
    alt: "New York City skyline with skyscrapers",
    spanClass: "lg:col-span-5",
  },
  {
    chip: "Limited / Beta",
    variant: "beta",
    title: "Eurozone sovereign debt",
    subtitle: "Selected issuers",
    description:
      "Available with explicit limitations shown beside each result.",
    image:
      "/images/product/financial-analytics/coverage-eurozone-sovereign.webp",
    alt: "Euro banknotes in blue light",
    spanClass: "lg:col-span-5",
  },
  {
    chip: "[Confirm tier]",
    variant: "outline",
    title: "Currencies and conversions",
    subtitle: "Original and converted amounts",
    description:
      "Converted figures always show the rate, its date and its provider next to the original amount.",
    image: "/images/product/financial-analytics/coverage-currencies.webp",
    alt: "Hands holding fanned currency notes",
    spanClass: "lg:col-span-7",
  },
];

const tierLegend: {
  label: string;
  variant: ChipVariant;
  description: string;
}[] = [
  {
    label: "Deep Coverage",
    variant: "deep",
    description:
      "High-confidence, production-supported depth for the named market.",
  },
  {
    label: "Supported",
    variant: "supported",
    description: "Production-supported, narrower than Deep Coverage.",
  },
  {
    label: "Limited / Beta",
    variant: "beta",
    description: "Usable, with limitations clearly labeled.",
  },
  {
    label: "Planned",
    variant: "outline",
    description: "On the roadmap. Not available to use.",
  },
  {
    label: "Architecture-ready",
    variant: "outline",
    description: "Technically possible. Does not mean covered.",
  },
];

export default function CoverageSection() {
  return (
    <section id="capabilities" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Know how deep the coverage goes before you rely on it.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Every area carries a plain label for its depth. If something is
            limited, you see the limit next to the result.
          </p>
        </Reveal>

        <div className="mt-[44px] grid grid-cols-1 gap-[20px] lg:grid-cols-12">
          {tiles.map((tile, index) => (
            <Reveal
              key={tile.title}
              delay={index * 0.05}
              as="article"
              className={clsx(
                "relative flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[16px] px-[26px] py-[24px]",
                tile.spanClass
              )}
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                sizes="(min-width: 1024px) 715px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a10301f] via-[#0a103080] via-[40%] to-[#0a1030f2] to-[82%]"
              />

              <div className="relative z-10">
                <span
                  className={clsx(
                    "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                    chipStyles[tile.variant]
                  )}
                >
                  {tile.chip}
                </span>
              </div>

              <div className="relative z-10 flex flex-col gap-[5px] pt-16">
                <h3 className="text-[25px] font-bold leading-[1.3] text-white">
                  {tile.title}
                </h3>
                <p className="text-[16px] font-semibold leading-[1.55] text-white">
                  {tile.subtitle}
                </p>
                <p className="max-w-[560px] text-[16px] leading-[24.8px] text-[#dfe1f2]">
                  {tile.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <dl className="mt-[32px] grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-5">
          {tierLegend.map((tier) => (
            <div key={tier.label} className="flex flex-col items-start gap-[8.25px]">
              <dt>
                <span
                  className={clsx(
                    "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                    chipStyles[tier.variant]
                  )}
                >
                  {tier.label}
                </span>
              </dt>
              <dd className="text-[14.5px] leading-[1.5] text-[#46566d]">
                {tier.description}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
