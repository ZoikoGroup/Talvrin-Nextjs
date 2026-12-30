"use client";

import { useState } from "react";
import Image from "next/image";

const MARKETS = {
  A: { start: 0, end: 6 },
  B: { start: 7, end: 15.5 },
  C: { start: 13.5, end: 20 },
};

type MarketId = keyof typeof MARKETS;

const VIEWS: {
  label: string;
  active: MarketId[];
  closed?: MarketId;
  overlap?: [number, number];
  title: string;
  text: string;
}[] = [
  {
    label: "Markets B and C",
    active: ["B", "C"],
    overlap: [13.5, 15.5],
    title: "They share two hours, 13:30 to 15:30 UTC",
    text: "Prices taken inside that window can be compared directly. Each keeps its own local time in the record.",
  },
  {
    label: "Markets A and B",
    active: ["A", "B"],
    title: "Their hours do not overlap",
    text: "One price is always older than the other. Record each observation time before comparing them.",
  },
  {
    label: "B and C on a holiday",
    active: ["B", "C"],
    closed: "C",
    title: "Market C is closed for a holiday",
    text: "Its latest price comes from an earlier session, so it should not be read as a same-day comparison.",
  },
];

const TERMS = [
  ["Observed", "When the price or figure was taken."],
  ["Reference period", "The days or months it describes."],
  ["Published", "When it became public. Often weeks later."],
  [
    "Cut-off",
    "Nothing published after this date is used, so hindsight cannot slip in.",
  ],
];

const percent = (hour: number) => `${(hour / 24) * 100}%`;

export default function CrossMarketHours() {
  const [selected, setSelected] = useState(0);
  const view = VIEWS[selected];

  return (
    <section className="relative w-full bg-[#0A1030] px-5 py-16 text-white antialiased md:px-8 sm:py-20">
      {/* Background image covers only the top of the section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]">
        <Image
          src="/images/solutions/cross-market-research/13.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1030]/20 via-[#0A1030]/50 to-[#0A1030]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <h2 className="max-w-md text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          It is always market hours somewhere.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Two prices from “the same day” may be hours apart. Choose what to
          compare and see whether the markets were open together.
        </p>

        <div className="mt-8 rounded-2xl bg-white p-5 text-[#14103A] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1 rounded-xl bg-[#ECEAF8] p-1">
              {VIEWS.map((item, i) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                  className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm ${
                    selected === i
                      ? "bg-white text-[#4A34D0] shadow-sm"
                      : "text-[#3D3A55]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <span className="rounded-md bg-[#FCEFCB] px-3 py-1.5 text-xs font-semibold text-[#7A5200]">
              Illustrative hours
            </span>
          </div>

          {/* Timeline: labels column + track column */}
          <div className="mt-10 grid grid-cols-[72px_1fr] sm:grid-cols-[96px_1fr]">
            <div className="space-y-5">
              {(Object.keys(MARKETS) as MarketId[]).map((id) => (
                <p
                  key={id}
                  className={`flex h-12 items-center text-xs font-semibold sm:text-sm ${
                    view.active.includes(id) ? "" : "text-[#9D9BAE]"
                  }`}
                >
                  Market {id}
                </p>
              ))}
            </div>

            <div className="relative">
              <div className="space-y-5">
                {(Object.keys(MARKETS) as MarketId[]).map((id) => {
                  const { start, end } = MARKETS[id];
                  const active = view.active.includes(id);
                  const closed = view.closed === id;
                  return (
                    <div
                      key={id}
                      className={`relative h-12 rounded-md ${active ? "bg-[#EFEDF8]" : "bg-[#F8F7FC]"}`}
                    >
                      {closed ? (
                        <span className="flex h-full items-center justify-center text-xs font-semibold text-[#77748C]">
                          Closed for holiday
                        </span>
                      ) : (
                        <span
                          className={`absolute inset-y-0 flex items-center justify-center rounded-md text-xs font-semibold text-white ${
                            active ? "bg-[#5A43EA]" : "bg-[#CBC9DB]"
                          }`}
                          style={{
                            left: percent(start),
                            width: percent(end - start),
                          }}
                        >
                          Open
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {view.overlap && (
                <div
                  className="pointer-events-none absolute -inset-y-2.5 rounded-md border-2 border-[#D99A1E] bg-[#F2B93B]/25"
                  style={{
                    left: percent(view.overlap[0]),
                    width: percent(view.overlap[1] - view.overlap[0]),
                  }}
                />
              )}

              <div className="mt-9 flex justify-between text-[11px] text-[#77748C] sm:text-xs">
                {["00:00", "06:00", "12:00", "18:00", "24:00"].map((time) => (
                  <span key={time}>{time}</span>
                ))}
              </div>
            </div>
          </div>

          <div role="status" className="mt-6 border-t border-black/10 pt-5">
            <h3 className="text-lg font-bold sm:text-xl">{view.title}</h3>
            <p className="mt-2 text-sm text-[#55536B]">{view.text}</p>
          </div>
        </div>

        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TERMS.map(([term, text]) => (
            <div key={term}>
              <dt className="text-base font-bold">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-white/65">
                {text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
