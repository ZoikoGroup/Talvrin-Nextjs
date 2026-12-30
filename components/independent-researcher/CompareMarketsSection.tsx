import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

interface CheckRow {
  question: string;
  badge: string;
  badgeClasses: string;
  note: string;
}

const COMPARISON_CHECKS: CheckRow[] = [
  {
    question: "Same period?",
    badge: "Match",
    badgeClasses: "bg-[#ddf5e5] text-[#13602f]",
    note: "Both cover January to December 2025.",
  },
  {
    question: "Same definition?",
    badge: "Different",
    badgeClasses: "bg-[#fde5e2] text-[#97231a]",
    note: "Market A counts new leases only. Market B counts every lease.",
  },
  {
    question: "Same currency?",
    badge: "Converted",
    badgeClasses: "bg-[#e7e2ff] text-[#3f2cbf]",
    note: "The exchange rate, its date and its source are shown.",
  },
  {
    question: "Full coverage?",
    badge: "Partial",
    badgeClasses: "bg-[#fff0d2] text-[#7a4b00]",
    note: "Market B has no data for August.",
  },
];

export default function CompareMarketsSection() {
  return (
    <section id="compare" className="bg-white py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Two markets, one question.
              <br />
              Is it the same question?
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Figures that share a name can measure different things. Run these four checks before
              you compare.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-11">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <figure className="relative h-[340px] sm:h-[440px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/market-a.webp`}
                alt="Market A waterfront warehouse district"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
              />
              <span className="absolute left-6 top-[22px] inline-flex items-center rounded-[7px] bg-white px-[11px] py-1 text-[16px] font-semibold leading-[1.4] text-[#171334]">
                Market A
              </span>
            </figure>

            <figure className="relative h-[340px] sm:h-[440px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/market-b.webp`}
                alt="Market B coastal skyline at dusk"
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
              />
              <span className="absolute left-6 top-[22px] inline-flex items-center rounded-[7px] bg-white px-[11px] py-1 text-[16px] font-semibold leading-[1.4] text-[#171334]">
                Market B
              </span>
            </figure>
          </div>

          {/* Overlapping check matrix */}
          <div className="relative z-10 mx-auto -mt-16 sm:-mt-[120px] max-w-[980px] rounded-[16px] bg-white px-6 pb-5 pt-3.5 shadow-[0_24px_30px_rgba(23,19,52,0.16)] sm:px-8">
            <ul className="divide-y divide-[#e5e4ea]">
              {COMPARISON_CHECKS.map((row) => (
                <li
                  key={row.question}
                  className="grid grid-cols-1 items-center gap-3 py-[15px] sm:grid-cols-[190px_150px_minmax(0,1fr)] sm:gap-5"
                >
                  <span className="text-[18px] font-bold leading-[1.55] text-[#171334]">
                    {row.question}
                  </span>
                  <span>
                    <span
                      className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${row.badgeClasses}`}
                    >
                      {row.badge}
                    </span>
                  </span>
                  <p className="text-[16px] leading-[1.55] text-[#46566d]">{row.note}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-2">
            <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
              Illustrative
            </span>
            <p className="text-[16px] leading-[1.55] text-[#171334]">
              <strong className="font-bold">Result:</strong> do not compare yet. The definitions
              differ.
            </p>
            <Link
              href="/research/market-intelligence"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              Explore cross-market research →
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
