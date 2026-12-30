import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

type CoverageChipTone = "deep" | "supported" | "beta";

const coverageBadgeClass: Record<CoverageChipTone, string> = {
  deep: "bg-[#5a43ea] text-white",
  supported: "bg-[#e7e2ff] text-[#3f2cbf]",
  beta: "bg-[#fff0d2] text-[#7a4b00]",
};

const coverageRows: {
  market: string;
  coverage: string;
  tone: CoverageChipTone;
  instruments: string;
  limitations: string;
  delay: string;
  reviewed: string;
}[] = [
  {
    market: "United States",
    coverage: "Deep Coverage",
    tone: "deep",
    instruments: "Treasuries",
    limitations: "None published [confirm]",
    delay: "[Confirm]",
    reviewed: "[Confirm]",
  },
  {
    market: "United Kingdom",
    coverage: "Deep Coverage",
    tone: "deep",
    instruments: "Gilts",
    limitations: "None published [confirm]",
    delay: "[Confirm]",
    reviewed: "[Confirm]",
  },
  {
    market: "United States",
    coverage: "Supported",
    tone: "supported",
    instruments: "Equities",
    limitations: "Narrower than Deep Coverage",
    delay: "[Confirm]",
    reviewed: "[Confirm]",
  },
  {
    market: "Eurozone",
    coverage: "Limited / Beta",
    tone: "beta",
    instruments: "Sovereign debt",
    limitations: "Selected issuers only [confirm]",
    delay: "[Confirm]",
    reviewed: "[Confirm]",
  },
];

const statusCards = [
  {
    title: "Available",
    description: "The value has a verified source and a timestamp.",
    icon: "/images/product/financial-analytics/icon-status-available.svg",
    iconBg: "bg-[#ddf5e5]",
  },
  {
    title: "Revised",
    description: "The value changed. The original is still there to compare.",
    icon: "/images/product/financial-analytics/icon-status-revised.svg",
    iconBg: "bg-[#fff0d2]",
  },
  {
    title: "Stale",
    description:
      "It has not been verified recently, so it is not shown as current.",
    icon: "/images/product/financial-analytics/icon-status-stale.svg",
    iconBg: "bg-[#fff0d2]",
  },
  {
    title: "Unsupported",
    description: "These items cannot be compared, and you are told why.",
    icon: "/images/product/financial-analytics/icon-status-unsupported.svg",
    iconBg: "bg-[#fde5e2]",
  },
  {
    title: "Restricted",
    description: "Rights or access apply. You can ask for access safely.",
    icon: "/images/product/financial-analytics/icon-status-restricted.svg",
    iconBg: "bg-[#e7e2ff]",
  },
  {
    title: "No data",
    description: "Nothing was reported. A gap is never shown as zero.",
    icon: "/images/product/financial-analytics/icon-status-no-data.svg",
    iconBg: "bg-[#e9ecf2]",
  },
];

export default function QualityLimitsSection() {
  return (
    <section id="quality" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            If the data has a limit, you will see it.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Check depth, timing and known limitations by market. No market is
            listed as covered until its sources have been reviewed.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-[28px] overflow-x-auto rounded-[16px] border border-[#e1e0ec] bg-white px-[8px] pb-[6px] pt-[32px]"
        >
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr>
                {[
                  "Market",
                  "Coverage",
                  "Instruments",
                  "Known limitations",
                  "Typical delay",
                  "Last reviewed",
                ].map((col) => (
                  <th
                    key={col}
                    className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {coverageRows.map((row) => (
                <tr key={`${row.market}-${row.instruments}`}>
                  <th
                    scope="row"
                    className="border-t border-[#e5e4ea] px-[14px] py-[14px] text-[15px] font-semibold leading-[1.55] text-[#171334]"
                  >
                    {row.market}
                  </th>
                  <td className="border-t border-[#e5e4ea] px-[14px] py-[13px]">
                    <span
                      className={clsx(
                        "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                        coverageBadgeClass[row.tone]
                      )}
                    >
                      {row.coverage}
                    </span>
                  </td>
                  <td className="border-t border-[#e5e4ea] px-[14px] py-[14px] text-[15px] leading-[1.55] text-[#171334]">
                    {row.instruments}
                  </td>
                  <td className="border-t border-[#e5e4ea] px-[14px] py-[14px] text-[15px] leading-[1.55] text-[#171334]">
                    {row.limitations}
                  </td>
                  <td className="border-t border-[#e5e4ea] px-[14px] py-[14px] text-[15px] leading-[1.55] text-[#171334]">
                    {row.delay}
                  </td>
                  <td className="border-t border-[#e5e4ea] px-[14px] py-[14px] text-[15px] leading-[1.55] text-[#171334]">
                    {row.reviewed}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal delay={0.12}>
          <h3 className="pt-[46px] text-[25px] font-bold leading-[1.3] text-[#171334]">
            What each status tells you
          </h3>
        </Reveal>

        <ul className="mt-[18px] grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3">
          {statusCards.map((card, index) => (
            <Reveal
              key={card.title}
              as="li"
              delay={index * 0.04}
              className="flex items-start gap-[16px] rounded-[16px] border border-[#e1e0ec] bg-white px-[22px] py-[20px]"
            >
              <span
                className={clsx(
                  "flex size-[44px] shrink-0 items-center justify-center rounded-[11px]",
                  card.iconBg
                )}
              >
                <Image
                  src={card.icon}
                  alt=""
                  width={23}
                  height={23}
                  unoptimized
                  className="shrink-0"
                />
              </span>
              <div className="flex flex-col gap-[2px]">
                <span className="text-[17px] font-bold leading-[1.55] text-[#171334]">
                  {card.title}
                </span>
                <span className="text-[14.5px] leading-[1.5] text-[#46566d]">
                  {card.description}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
