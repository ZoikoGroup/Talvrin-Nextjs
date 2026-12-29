"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface ResearchEntry {
  id: string;
  date: string;
  sortOrder: number;
  month: string;
  title: string;
  meta: string;
  category: "Token" | "Stablecoin" | "Native asset";
  source: "Project records" | "Regulator" | "Market data";
  status: "Current" | "Corrected";
  plusIcon: string;
  plusSize: number;
  summary: string;
}

const entries: ResearchEntry[] = [
  {
    id: "exa-identity",
    date: "Jun 24, 2026",
    sortOrder: 5,
    month: "June 2026",
    title: "Two tokens, one symbol: how to tell EXA apart",
    meta: "Token · EXA · Project records",
    category: "Token",
    source: "Project records",
    status: "Current",
    plusIcon: "/images/markets/digital-assets/icon-research-plus.svg",
    plusSize: 76.56,
    summary:
      "Walks through network names, contract hashes, and deployer records for separating the native asset EXA from token lookalikes.",
  },
  {
    id: "stablecoin-reserves",
    date: "Jun 11, 2026",
    sortOrder: 4,
    month: "June 2026",
    title: "What a stablecoin reserve report does and does not cover",
    meta: "Stablecoin · EXD · Regulator",
    category: "Stablecoin",
    source: "Regulator",
    status: "Current",
    plusIcon: "/images/markets/digital-assets/icon-research-plus.svg",
    plusSize: 76.56,
    summary:
      "Separates periodic attestation dates, custodian statements, and intraday market pricing when reviewing EXD reserve disclosures.",
  },
  {
    id: "reported-vs-reviewed-volume",
    date: "May 28, 2026",
    sortOrder: 3,
    month: "May 2026",
    title: "Reported volume against reviewed volume",
    meta: "Native asset · EXC · Market data",
    category: "Native asset",
    source: "Market data",
    status: "Corrected",
    plusIcon: "/images/markets/digital-assets/icon-research-plus-sm.svg",
    plusSize: 61.8,
    summary:
      "Updated after excluding one venue whose self-reported volume could not be reconciled. Both original and revised totals remain visible.",
  },
  {
    id: "token-classification",
    date: "May 14, 2026",
    sortOrder: 2,
    month: "May 2026",
    title: "Reading a consultation paper on token classification",
    meta: "Token · EXA, EXT · Regulator",
    category: "Token",
    source: "Regulator",
    status: "Current",
    plusIcon: "/images/markets/digital-assets/icon-research-plus.svg",
    plusSize: 76.56,
    summary:
      "Notes what is open for public comment versus enforceable today, without inferring final rules before publication.",
  },
  {
    id: "day-end-cutoff",
    date: "Apr 22, 2026",
    sortOrder: 1,
    month: "April 2026",
    title: "Why daily prices depend on when the day ends",
    meta: "Native asset · EXC · Market data",
    category: "Native asset",
    source: "Market data",
    status: "Current",
    plusIcon: "/images/markets/digital-assets/icon-research-plus.svg",
    plusSize: 76.56,
    summary:
      "Compares 00:00 UTC daily reference snapshots against regional session closes across continuously trading crypto venues.",
  },
];

export default function ResearchLibrarySection() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All categories");
  const [source, setSource] = useState("All sources");
  const [published, setPublished] = useState("Any date");
  const [sortOrder, setSortOrder] = useState("Newest first");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = entries.filter((entry) => {
      if (
        q &&
        !`${entry.title} ${entry.meta}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (category !== "All categories" && entry.category !== category) {
        return false;
      }
      if (source !== "All sources" && entry.source !== source) {
        return false;
      }
      if (published !== "Any date" && entry.month !== published) {
        return false;
      }
      return true;
    });

    return list.sort((a, b) =>
      sortOrder === "Newest first"
        ? b.sortOrder - a.sortOrder
        : a.sortOrder - b.sortOrder,
    );
  }, [query, category, source, published, sortOrder]);

  return (
    <section id="research-library" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:gap-[56px]">
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Find research, and see what stands behind it.
            </h2>
            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              Search by asset or symbol, then narrow by category, source or
              date. Corrected research stays findable, with the correction
              shown.
            </p>
          </Reveal>

          <Reveal
            delay={0.08}
            className="relative h-[260px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[300px]"
          >
            <Image
              src="/images/markets/digital-assets/research-library-reader.webp"
              alt="Woman reading on a laptop beside a stack of books"
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>

        <Reveal
          delay={0.1}
          className="mt-[38px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]"
        >
          <label className="flex flex-col gap-[6.7px]">
            <span className="text-[14px] font-semibold leading-[1.55] text-[#46566d]">
              Asset name or symbol
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try EXA or stablecoin"
              className="h-[50px] w-full rounded-[8px] border border-[#b9bfd0] bg-white px-[14px] text-[16px] text-[#171334] placeholder:text-[#757575] focus:border-[#6f5bff] focus:outline-none"
            />
          </label>

          {[
            {
              label: "Category",
              value: category,
              setter: setCategory,
              options: ["All categories", "Native asset", "Token", "Stablecoin"],
            },
            {
              label: "Source",
              value: source,
              setter: setSource,
              options: [
                "All sources",
                "Project records",
                "Regulator",
                "Market data",
              ],
            },
            {
              label: "Published",
              value: published,
              setter: setPublished,
              options: ["Any date", "June 2026", "May 2026", "April 2026"],
            },
            {
              label: "Sort",
              value: sortOrder,
              setter: setSortOrder,
              options: ["Newest first", "Oldest first"],
            },
          ].map((ctrl) => (
            <label key={ctrl.label} className="flex flex-col gap-[6.7px]">
              <span className="text-[14px] font-semibold leading-[1.55] text-[#46566d]">
                {ctrl.label}
              </span>
              <div className="relative">
                <select
                  value={ctrl.value}
                  onChange={(e) => ctrl.setter(e.target.value)}
                  className="h-[50px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#b9bfd0] bg-white pl-[14px] pr-[36px] text-[16px] text-[#171334] focus:border-[#6f5bff] focus:outline-none"
                >
                  {ctrl.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <Image
                  src="/images/markets/digital-assets/icon-select-chevron.svg"
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                  className="pointer-events-none absolute right-[14px] top-1/2 -translate-y-1/2"
                />
              </div>
            </label>
          ))}
        </Reveal>

        <div className="flex flex-wrap items-center justify-between gap-3 pb-[12px] pt-[26px]">
          <p className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
          </p>
          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Sample entries, not published research
          </span>
        </div>

        <ul className="border-b border-[#d5d3e4]">
          {filtered.length === 0 ? (
            <li className="border-t border-[#d5d3e4] py-[28px] text-[16px] text-[#56637a]">
              No sample entries match those filters.
            </li>
          ) : (
            filtered.map((item) => {
              const isExpanded = expandedId === item.id;
              return (
                <li key={item.id} className="border-t border-[#d5d3e4]">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : item.id)
                    }
                    className="flex w-full cursor-pointer flex-wrap items-center gap-x-[24px] gap-y-3 py-[20px] text-left transition-colors hover:bg-white/50 sm:flex-nowrap"
                  >
                    <span className="w-[120px] shrink-0 text-[16px] leading-[1.3] text-[#56637a]">
                      {item.date}
                    </span>

                    <span className="min-w-0 flex-1">
                      <b className="block text-[20px] font-bold leading-[1.35] text-[#171334]">
                        {item.title}
                      </b>
                      <span className="mt-[3px] block text-[16px] leading-[1.3] text-[#56637a]">
                        {item.meta}
                      </span>
                    </span>

                    <span
                      className={`inline-flex shrink-0 items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${
                        item.status === "Corrected"
                          ? "bg-[#fff0d2] text-[#7a4b00]"
                          : "bg-[#ddf5e5] text-[#13602f]"
                      }`}
                    >
                      {item.status}
                    </span>

                    <span className="flex w-[76.56px] shrink-0 items-center justify-center">
                      <Image
                        src={item.plusIcon}
                        alt=""
                        width={item.plusSize}
                        height={item.plusSize}
                        unoptimized
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-45" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="pb-[22px] pl-0 text-[16px] leading-[24.8px] text-[#46566d] sm:pl-[144px] sm:pr-24">
                      {item.summary}
                    </div>
                  )}
                </li>
              );
            })
          )}
        </ul>
      </Container>
    </section>
  );
}
