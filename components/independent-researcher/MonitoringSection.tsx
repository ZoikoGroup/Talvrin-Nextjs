import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const UPDATES = [
  {
    date: "Feb 13, 2026",
    chip: "Corrected",
    chipClasses: "bg-[#fff0d2] text-[#7a4b00]",
    title: "Interest rates and prices in Example Country",
    summary: "Annual price rise changed from 3.4% to 3.1% after an official revision.",
  },
  {
    date: "Jan 24, 2026",
    chip: "New",
    chipClasses: "bg-[#ddf5e5] text-[#13602f]",
    title: "Interest rates and prices in Example Country",
    summary: "First version, with three sources.",
  },
  {
    date: "Jan 9, 2026",
    chip: "Method",
    chipClasses: "bg-[#e7e2ff] text-[#3f2cbf]",
    title: "Document review, version 1.2",
    summary: "Retrieval dates must now be recorded separately from publication dates.",
  },
];

export default function MonitoringSection() {
  return (
    <section id="monitoring" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              The evidence keeps
              <br />
              moving after you finish.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Figures get revised and policies change. These two paths help you see what happened
              next.
            </p>
          </Reveal>
        </div>

        <div className="mt-11 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="flex h-full flex-col overflow-hidden rounded-[16px] bg-white">
              <div className="relative h-[280px] sm:h-[330px] w-full bg-[#171334]">
                <Image
                  src={`${IMAGE_DIR}/monitoring-card.webp`}
                  alt="Researcher reviewing source updates on a laptop with coffee"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-[30px] pb-6 pt-[26px]">
                <h3 className="text-[26px] font-bold leading-[1.3] text-[#171334]">
                  Continuous Monitoring
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-[#46566d]">
                  Read about how a source could be watched for corrections and new versions.
                </p>

                <div className="mt-4">
                  <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0_0_0_1.5px_#97a1b5]">
                    Not yet confirmed
                  </span>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.5] text-[#56637a]">
                  Alerts and subscriptions are not offered on this page.
                </p>

                <div className="mt-auto pt-4">
                  <Link
                    href="/product/alerts"
                    className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                  >
                    Read about monitoring →
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="flex h-full flex-col overflow-hidden rounded-[16px] bg-white">
              <div className="relative h-[280px] sm:h-[330px] w-full bg-[#171334]">
                <Image
                  src={`${IMAGE_DIR}/central-bank-card.webp`}
                  alt="Policy briefing audience listening to a presentation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-[30px] pb-6 pt-[26px]">
                <h3 className="text-[26px] font-bold leading-[1.3] text-[#171334]">
                  Central Bank Research
                </h3>
                <p className="mt-2.5 text-[16px] leading-[1.55] text-[#46566d]">
                  Go from a headline about interest rates back to the statement itself. Sources are
                  read in this order:
                </p>

                <ol className="mt-3.5 space-y-1.5 text-[16px] leading-[1.55] text-[#171334]">
                  <li>
                    <strong className="font-bold">1.</strong> The bank’s own statement
                  </li>
                  <li>
                    <strong className="font-bold">2.</strong> Its published minutes and data
                  </li>
                  <li>
                    <strong className="font-bold">3.</strong> News and commentary about it
                  </li>
                </ol>

                <div className="mt-auto pt-4">
                  <Link
                    href="/markets/central-banks"
                    className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                  >
                    Open central bank research →
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="mt-7 grid grid-cols-1 gap-10 pt-7 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[72px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[28px] font-bold leading-[1.3] text-[#171334]">
                Research updates
              </h3>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Sample entries
              </span>
            </div>

            <ol className="mt-[18px] divide-y divide-[#dcdaea] border-t border-[#dcdaea]">
              {UPDATES.map((entry) => (
                <li
                  key={`${entry.date}-${entry.chip}`}
                  className="grid grid-cols-1 items-start gap-3 py-[22px] sm:grid-cols-[110px_118px_minmax(0,1fr)] sm:gap-5"
                >
                  <span className="text-[16px] leading-[1.55] text-[#56637a]">{entry.date}</span>
                  <span>
                    <span
                      className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${entry.chipClasses}`}
                    >
                      {entry.chip}
                    </span>
                  </span>
                  <div>
                    <p className="text-[18px] font-bold leading-[1.55] text-[#171334]">
                      {entry.title}
                    </p>
                    <p className="text-[16px] leading-[1.55] text-[#56637a]">{entry.summary}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-2">
              <Link
                href="/resources/release-notes"
                className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
              >
                See all research updates →
              </Link>
            </div>
          </div>

          <div className="relative min-h-[360px] lg:h-[416px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/updates-notebook.webp`}
              alt="Person writing research notes beside a laptop and coffee"
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
