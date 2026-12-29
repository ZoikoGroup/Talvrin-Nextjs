import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const currencies = [
  {
    symbol: "$",
    code: "USD",
    name: "U.S. dollar",
    source: "Federal Reserve",
    decimals: "2 decimal places",
    coinBackground:
      "radial-gradient(circle at 32% 26%, #ffe9b8 0%, #fad17b 22.5%, #f8c45c 33.75%, #f5b83d 45%, #d79928 66.5%, #b97a12 88%)",
    symbolColor: "text-[#3d2500]",
  },
  {
    symbol: "€",
    code: "EUR",
    name: "Euro",
    source: "European Central Bank",
    decimals: "2 decimal places",
    coinBackground:
      "radial-gradient(circle at 32% 26%, #a99bff 0%, #8c7bff 21%, #6f5bff 42%, #5744df 62%, #3f2cbf 82%)",
    symbolColor: "text-white",
  },
  {
    symbol: "¥",
    code: "JPY",
    name: "Japanese yen",
    source: "Bank of Japan",
    decimals: "No decimal places",
    coinBackground:
      "radial-gradient(circle at 32% 26%, #ffffff 0%, #dcd5ff 48%, #a99bff 92%)",
    symbolColor: "text-[#3f2cbf]",
  },
  {
    symbol: "£",
    code: "GBP",
    name: "Pound sterling",
    source: "Bank of England",
    decimals: "2 decimal places",
    coinBackground:
      "radial-gradient(circle at 32% 26%, #5b5891 0%, #433f79 22.5%, #2a2560 45%, #1c1b4b 66.5%, #0d1036 88%)",
    symbolColor: "text-white",
  },
];

const pairRows = [
  {
    pair: "EUR/USD",
    meaning: "U.S. dollars per 1 euro",
    status: "Not yet confirmed",
  },
  {
    pair: "GBP/USD",
    meaning: "U.S. dollars per 1 pound",
    status: "Not yet confirmed",
  },
  {
    pair: "USD/JPY",
    meaning: "Japanese yen per 1 U.S. dollar",
    status: "Not yet confirmed",
  },
  {
    pair: "EUR/GBP",
    meaning: "Pounds per 1 euro",
    status: "Not yet confirmed",
  },
];

const statusLabels = [
  {
    label: "Supported",
    description: "The source, scope and rights have been checked.",
    badgeClass: "bg-[#e7e2ff] text-[#3f2cbf]",
  },
  {
    label: "Limited",
    description: "Usable, with the exact limits stated beside it.",
    badgeClass: "bg-[#fff0d2] text-[#7a4b00]",
  },
  {
    label: "Planned",
    description: "Not available yet. No sample data is passed off as real.",
    badgeClass:
      "bg-white text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]",
  },
  {
    label: "Unavailable",
    description: "Not covered. You are pointed to a safe next step.",
    badgeClass: "bg-[#fde5e2] text-[#97231a]",
  },
  {
    label: "Stale",
    description: "Past its expected update. The last valid time is shown.",
    badgeClass: "bg-[#fff0d2] text-[#7a4b00]",
  },
  {
    label: "Access restricted",
    description: "Rights apply. You are told how to ask for access.",
    badgeClass: "bg-[#e7e2ff] text-[#3f2cbf]",
  },
];

export default function CoverageSection() {
  return (
    <section id="coverage" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Check what is covered before you build on it.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            Currency facts are easy to state. Rate coverage is not, so nothing
            is marked as supported until its source and rights are confirmed.
          </p>
        </Reveal>

        <div className="mt-[44px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {currencies.map((cur, idx) => (
            <Reveal
              key={cur.code}
              delay={idx * 0.05}
              className="flex flex-col items-start rounded-[16px] bg-[linear-gradient(160deg,#1d1760_0%,#0a1030_100%)] px-[22px] pb-[22px] pt-[24px]"
            >
              <div
                className="relative flex size-[92px] items-center justify-center rounded-full shadow-[0px_12.88px_27.6px_0px_rgba(10,16,48,0.35)]"
                style={{ background: cur.coinBackground }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0px_0px_0px_4.14px_rgba(255,255,255,0.28),inset_0px_0px_0px_7.82px_rgba(23,19,52,0.22)]"
                />
                <span
                  className={`relative text-[46px] font-bold leading-none ${cur.symbolColor}`}
                >
                  {cur.symbol}
                </span>
              </div>
              <h3 className="pt-[19px] text-[23px] font-bold leading-[1.3] text-white">
                {cur.code}
              </h3>
              <p className="text-[16px] font-semibold leading-[1.55] text-white">
                {cur.name}
              </p>
              <p className="pt-[7px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                {cur.source}
                <br />
                {cur.decimals}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-[18px]">
          <div className="overflow-x-auto rounded-[16px] border border-[#e1e0ec] bg-white px-[8px] pb-[6px] pt-[12px]">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Pair
                  </th>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Base and quote
                  </th>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Rate coverage
                  </th>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Source
                  </th>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Last observation
                  </th>
                  <th className="px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Rights
                  </th>
                </tr>
              </thead>
              <tbody>
                {pairRows.map((row) => (
                  <tr key={row.pair} className="border-t border-[#e5e4ea]">
                    <th className="px-[14px] pb-[17px] pt-[12px] text-[15px] font-semibold leading-[1.55] text-[#171334]">
                      {row.pair}
                    </th>
                    <td className="px-[14px] pb-[17px] pt-[12px] text-[15px] leading-[1.55] text-[#171334]">
                      {row.meaning}
                    </td>
                    <td className="px-[14px] py-[13px]">
                      <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-[14px] pb-[17px] pt-[12px] text-[15px] leading-[1.55] text-[#171334]">
                      [Confirm]
                    </td>
                    <td className="px-[14px] pb-[17px] pt-[12px] text-[15px] leading-[1.55] text-[#171334]">
                      [Confirm]
                    </td>
                    <td className="px-[14px] pb-[17px] pt-[12px] text-[15px] leading-[1.55] text-[#171334]">
                      [Confirm]
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal delay={0.14} className="mt-[43px]">
          <h3 className="text-[24px] font-bold leading-[1.3] text-[#171334]">
            The labels you will see
          </h3>
          <dl className="mt-[18px] grid grid-cols-1 gap-x-[32px] gap-y-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {statusLabels.map((item) => (
              <div key={item.label} className="flex flex-col items-start gap-[8px]">
                <dt>
                  <span
                    className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${item.badgeClass}`}
                  >
                    {item.label}
                  </span>
                </dt>
                <dd className="text-[14.5px] leading-[1.5] text-[#46566d]">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
