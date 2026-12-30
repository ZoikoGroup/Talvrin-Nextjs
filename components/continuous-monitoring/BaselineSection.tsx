const BASELINE_DETAILS = [
  { label: "Conclusion", value: "Rents were still rising, by 3.8% a year" },
  { label: "Scope", value: "Example City, private rentals" },
  { label: "Reviewed", value: "Jun 10, 2026" },
  { label: "Method", value: "Document review, version 1.2" },
  { label: "Known gap", value: "Rooms in shared homes are not counted" },
];

const SOURCES_USED = [
  {
    title: "Rent bulletin, version 1",
    meta: "Example Statistics Office. Published Jun 4, 2026.",
  },
  {
    title: "Housing permits, April 2026",
    meta: "Example City Council. Published May 28, 2026.",
  },
  {
    title: "Tenant survey 2026",
    meta: "Example Housing Charity. Published Mar 9, 2026.",
  },
];

export default function BaselineSection() {
  return (
    <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
            To see what changed, remember where you started.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-[#55596B]">
            A baseline is a dated picture of your question and the sources you
            used. It is kept as it was.
          </p>
        </div>

        {/* Main Card */}
        <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-sm lg:grid-cols-2">
          {/* Left Panel: Baseline Details */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm font-semibold text-[#5B45E0]">
                Baseline, June 10, 2026
              </span>
              <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                Illustrative
              </span>
            </div>

            <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
              Are rents in Example City still rising?
            </h3>

            <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3]">
              {BASELINE_DETAILS.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 gap-1 py-3.5 text-sm sm:grid-cols-[120px_1fr] sm:gap-4"
                >
                  <dt className="text-[#6B6F80]">{item.label}</dt>
                  <dd className="font-semibold text-[#1A1238]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Panel: Sources Used */}
          <div className="bg-[#F2F0FA] p-6 sm:p-8 lg:p-10">
            <h3 className="text-lg font-bold text-[#1A1238]">
              Sources used that day
            </h3>

            <ul className="mt-5 divide-y divide-[#E2DFF0] border-t border-[#E2DFF0]">
              {SOURCES_USED.map((source) => (
                <li key={source.title} className="py-5">
                  <p className="text-sm font-bold text-[#1A1238]">
                    {source.title}
                  </p>
                  <p className="mt-1 text-sm text-[#6B6F80]">{source.meta}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
