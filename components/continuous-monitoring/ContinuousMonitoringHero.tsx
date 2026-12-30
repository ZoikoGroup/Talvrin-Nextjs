import Image from "next/image";
import Link from "next/link";

const TIMELINE = [
  { date: "Jun 10", text: "You reviewed version 1", dot: "bg-[#9AA1AE]" },
  { date: "Jun 18", text: "Version 2 was published", dot: "bg-[#6F5BFF]" },
  { date: "Next", text: "You decide what it means", dot: "bg-[#F2B93B]" },
];

export default function ContinuousMonitoringHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#F3F2F1] text-[#1A1238] antialiased">
      {/* Image: below the text on mobile, on the right side on desktop */}
      <div className="absolute inset-y-0 right-0 hidden w-[62%] lg:block">
        <Image
          src="/images/solutions/continuous-monitoring/1.png"
          alt="Researcher reviewing sources at her desk"
          fill
          priority
          sizes="62vw"
          className="object-cover"
        />
        <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#F3F2F1] via-[#F3F2F1]/70 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 lg:flex lg:min-h-[640px] lg:items-center lg:py-20">
        <div className="lg:w-[42%]">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#5B45E0]">
            Solutions / Continuous Monitoring
          </p>
          <span className="mt-3 block h-1 w-20 rounded-full bg-[#6F5BFF]" />

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-[54px]">
            Return to your research when the evidence changes.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#55596B] sm:text-lg">
            Understand new or revised sources linked to a research question,
            inspect the change and decide what deserves reassessment.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#monitoring-workflow"
              className="rounded-lg bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#5B45E0]"
            >
              Explore monitoring workflow
            </Link>
            <Link
              href="#types-of-change"
              className="rounded-lg border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-[#FAFAFA]"
            >
              See types of change
            </Link>
          </div>

          <p className="mt-5 max-w-md text-xs leading-relaxed text-[#6B6F80] sm:text-sm">
            This follows sources, not prices. Coverage and frequency depend on
            what has been released.
          </p>
        </div>

        {/* Mobile image */}
        <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
          <Image
            src="/images/solutions/continous-monitoring/1.png"
            alt="Researcher reviewing sources at her desk"
            fill
            sizes="100vw"
            className="object-cover object-right"
          />
        </div>

        {/* Floating card */}
        <div className="mt-4 rounded-2xl bg-white p-6 shadow-[0_20px_45px_rgba(0,0,0,0.18)] lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 lg:w-[360px]">
          <div className="flex items-center justify-between gap-3 text-xs font-semibold">
            <span className="rounded-md bg-[#E8E4FF] px-2.5 py-1.5 text-[#4A34C9]">
              Source updated
            </span>
            <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1.5 text-[#7A5400]">
              Illustrative
            </span>
          </div>

          <h2 className="mt-4 text-lg font-bold">Rent bulletin, version 2</h2>
          <p className="mt-1 text-sm text-[#6B6F80]">
            Now refers to April, not May
          </p>

          <ol className="mt-5 space-y-3 text-sm">
            {TIMELINE.map((item) => (
              <li key={item.date} className="flex items-center gap-3">
                <span className="w-12 shrink-0 text-xs text-[#6B6F80]">
                  {item.date}
                </span>
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`}
                />
                <span>{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
