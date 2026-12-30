import Image from "next/image";
import Link from "next/link";

const MARKET_CARDS = [
  {
    market: "Market A",
    value: "+2.1%",
    period: "March to May 2026",
    image: "/images/solutions/cross-market-research/1.png",
    alt: "Analyst reviewing Market A reports at a desk",
  },
  {
    market: "Market B",
    value: "+1.4%",
    period: "March to May 2026",
    image: "/images/solutions/cross-market-research/2.png",
    alt: "Researcher taking notes during a Market B call",
  },
  {
    market: "Market C",
    value: "Left out",
    period: "Only has yearly figures",
    image: "/images/solutions/cross-market-research/3.png",
    alt: "Analyst working on Market C data at a workstation",
  },
];

export default function CrossMarketResearchHero() {
  return (
    <section className="w-full bg-[#060922] text-white antialiased">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F2B93B]">
              Solutions / Cross-Market Research
            </p>
            <span
              className="mt-3 block h-1 w-14 rounded-full bg-[#6F5BFF]"
              aria-hidden="true"
            />

            <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl xl:text-[54px]">
              Research across markets without losing the evidence.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed text-white/75">
              Explore how market, policy, issuer and currency evidence can be
              examined together, with scope, timing and source limitations
              visible.
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="#cross-market-workflow"
                className="rounded-xl bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B45E0]"
              >
                Explore cross-market workflow
              </Link>
              <Link
                href="#market-coverage"
                className="rounded-xl border border-white/25 bg-transparent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
              >
                Review market coverage
              </Link>
            </div>

            <p className="mt-6 max-w-md text-xs leading-relaxed text-white/60">
              Research and intelligence only. No trade execution or personal
              recommendations. Market and source availability varies.
            </p>
          </div>

          {/* Right column: Question header + 3 market portrait cards */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-white px-6 py-4 text-[#1A1238] shadow-[0_20px_45px_rgba(0,0,0,0.35)]">
              <div>
                <p className="text-xs font-semibold text-[#5B45E0]">
                  One question
                </p>
                <p className="mt-1 text-base font-bold tracking-tight sm:text-lg">
                  Did shop prices rise faster in Market A or Market B this
                  spring?
                </p>
              </div>

              <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                Illustrative
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {MARKET_CARDS.map((card) => (
                <div
                  key={card.market}
                  className="group relative aspect-[2/4] overflow-hidden rounded-2xl bg-[#121636]"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 24vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#060922]/75 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white px-4 py-3 text-[#1A1238] shadow-md">
                    <p className="text-xs font-medium text-[#55596B]">
                      {card.market}
                    </p>
                    <p className="mt-0.5 text-base font-bold tracking-tight">
                      {card.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6B6F80]">
                      {card.period}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
