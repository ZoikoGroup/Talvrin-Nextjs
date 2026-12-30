import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const boundaryCards = [
  {
    title: "Observed value",
    quote: "“Operating margin was 19.6% in FY2025.”",
    caption: "Linked to its source and version.",
    icon: "/images/product/financial-analytics/icon-boundary-observed.svg",
    cardClass: "border-2 border-solid border-[#171334] bg-white",
  },
  {
    title: "Your assumption",
    quote: "“Assume margin stays at 19.6%.”",
    caption: "Marked as yours. Not a forecast from Talvrin.",
    icon: "/images/product/financial-analytics/icon-boundary-assumption.svg",
    cardClass: "border-2 border-dashed border-[#8a5a12] bg-[#fffaf0]",
  },
  {
    title: "AI-assisted explanation",
    quote: "“Margin rose in both of the last two reported years.”",
    caption: "Labeled, and never used as evidence.",
    icon: "/images/product/financial-analytics/icon-boundary-ai.svg",
    cardClass: "border-2 border-solid border-[#b9adff] bg-[#f3f1ff]",
  },
];

export default function BoundariesSection() {
  return (
    <section className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[40px]">
          <Reveal className="relative min-h-[380px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[488px]">
            <Image
              src="/images/product/financial-analytics/boundaries-researcher-thinking.webp"
              alt="Researcher pausing to think at a table"
              fill
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col items-start">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              You can always tell a fact from an opinion.
            </h2>

            <p className="mt-[16px] max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              Observed values, your own assumptions and AI-assisted explanations
              look different, and they are never blended together.
            </p>

            <div className="mt-[28px] grid w-full grid-cols-1 gap-[20px] md:grid-cols-3">
              {boundaryCards.map((card) => (
                <div
                  key={card.title}
                  className={clsx(
                    "flex flex-col items-start gap-[6px] rounded-[16px] p-[20px]",
                    card.cardClass
                  )}
                >
                  <Image
                    src={card.icon}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    className="shrink-0"
                  />
                  <h3 className="pt-[10px] text-[20px] font-bold leading-[26px] text-[#171334]">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.5] text-[#171334]">
                    {card.quote}
                  </p>
                  <p className="pt-[4px] text-[14.5px] leading-[1.5] text-[#56637a]">
                    {card.caption}
                  </p>
                </div>
              ))}
            </div>

            <p className="pt-[22px] text-[16px] font-semibold leading-[1.55] text-[#171334]">
              You will not find buy, sell or hold calls here, or projected
              returns.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
