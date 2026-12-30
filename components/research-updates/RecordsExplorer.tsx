"use client";

import { useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  h2Class,
  SectionIntro,
  SegmentedControl,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR, labelTone, type Label } from "./shared";

const topics = [
  { name: "Macro", image: "topic-macro" },
  { name: "Central banks", image: "topic-central-banks" },
  { name: "Companies", image: "topic-companies" },
  { name: "Market structure", image: "topic-market-structure" },
  { name: "Fixed income", image: "topic-fixed-income" },
  { name: "Regulation", image: "topic-regulation" },
  { name: "Evidence and data", image: "topic-evidence-data" },
  { name: "Methodology", image: "topic-methodology" },
] as const;

type Topic = (typeof topics)[number]["name"];
type SortKey = "changed" | "published";
type Order = "newest" | "oldest";

/** Dates are ISO strings so they sort correctly as plain text. */
const records: {
  title: string;
  topic: Topic;
  label: Label;
  changed: string;
  published: string;
  change: string;
  image: string;
}[] = [
  {
    title: "How shop prices are counted in two cities",
    topic: "Macro",
    label: "Corrected",
    changed: "2026-06-24",
    published: "2026-05-12",
    change: "One figure went from 2.4% to 2.1% after the source revised its table.",
    image: "record-shop-prices",
  },
  {
    title: "Reading a central bank statement",
    topic: "Central banks",
    label: "Updated",
    changed: "2026-06-18",
    published: "2026-04-02",
    change: "A new section on minutes was added.",
    image: "record-central-bank-statement",
  },
  {
    title: "What a filing date tells you",
    topic: "Companies",
    label: "New",
    changed: "2026-06-11",
    published: "2026-06-11",
    change: "Nothing yet. This is the first version.",
    image: "record-filing-date",
  },
  {
    title: "How trading venues differ",
    topic: "Market structure",
    label: "Reviewed",
    changed: "2026-06-03",
    published: "2026-02-19",
    change: "Checked again. Nothing needed to change.",
    image: "record-trading-venues",
  },
  {
    title: "Estimated bond volumes, March",
    topic: "Fixed income",
    label: "Retracted",
    changed: "2026-05-27",
    published: "2026-04-20",
    change: "The source withdrew its data, so a notice replaced the article.",
    image: "record-bond-volumes",
  },
  {
    title: "Notes on the old reporting form",
    topic: "Regulation",
    label: "Archived",
    changed: "2026-05-15",
    published: "2025-08-06",
    change: "The form is no longer in use. The notes were not wrong.",
    image: "record-reporting-form",
  },
  {
    title: "Keeping editions of a source apart",
    topic: "Evidence and data",
    label: "New",
    changed: "2026-05-06",
    published: "2026-05-06",
    change: "Nothing yet. This is the first version.",
    image: "record-source-editions",
  },
  {
    title: "How we label uncertainty",
    topic: "Methodology",
    label: "Updated",
    changed: "2026-04-29",
    published: "2025-11-10",
    change: "The meaning of each label was explained in more detail.",
    image: "record-uncertainty-labels",
  },
];

const sortOptions = [
  { value: "changed", label: "When it changed" },
  { value: "published", label: "When first published" },
] as const;

const orderOptions = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
] as const;

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const formatDate = (iso: string) => dateFormat.format(new Date(iso));

/** The topic picker filters the record list, so both sections share state here. */
export default function RecordsExplorer() {
  const [topic, setTopic] = useState<Topic | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("changed");
  const [order, setOrder] = useState<Order>("newest");
  const [openTitle, setOpenTitle] = useState<string | null>(null);

  const visible = records
    .filter((item) => !topic || item.topic === topic)
    .sort((a, b) => {
      const byDate = a[sortKey].localeCompare(b[sortKey]);
      return order === "newest" ? -byDate : byDate;
    });

  return (
    <>
      <section id="topics" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
        <Container>
          <SectionIntro title="Pick a subject.">
            Topics are set by the editors, not guessed from keywords. Choose one
            to filter the records further down.
          </SectionIntro>
          <Reveal delay={0.08} className="mt-[40px]">
            <div
              role="group"
              aria-label="Filter records by topic"
              className="grid grid-cols-2 gap-[14px] lg:grid-cols-4"
            >
              {topics.map((item) => {
                const isActive = item.name === topic;
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setTopic(isActive ? null : item.name)}
                    className={clsx(
                      "group relative flex h-[128px] cursor-pointer items-end overflow-hidden rounded-[14px] bg-[#0a1131] px-[16px] pb-[11px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5a43ea]",
                      isActive &&
                        "ring-[3px] ring-[#6f5bff] ring-offset-2 ring-offset-white",
                    )}
                  >
                    <Image
                      src={`${IMAGE_DIR}/${item.image}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 300px, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,17,49,0.12)_0%,rgba(10,17,49,0.53)_48%,rgba(10,17,49,0.82)_100%)]"
                    />
                    <span className="relative text-[17px] font-semibold leading-[26px] text-white">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </Container>
      </section>

      <section
        id="records"
        className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
      >
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_494px] lg:gap-[56px]">
            <Reveal>
              <h2 className={`${h2Class} text-[#171334]`}>
                Old article, new date?
                <br /> Look at which date.
              </h2>
              <p className="mt-[18px] max-w-[650px] text-[19px] leading-[1.5] text-[#46566d]">
                An article can be published in August and corrected in June.
                Choose which date to sort by, and watch the order change.
              </p>
              <div className="mt-[24px] flex flex-wrap gap-[12px]">
                <SegmentedControl
                  label="Sort by date"
                  options={sortOptions}
                  value={sortKey}
                  onChange={setSortKey}
                />
                <SegmentedControl
                  label="Sort order"
                  options={orderOptions}
                  value={order}
                  onChange={setOrder}
                />
              </div>
            </Reveal>
            <Reveal
              delay={0.1}
              className="relative h-[240px] overflow-hidden rounded-[16px] bg-[#171334] sm:h-[280px]"
            >
              <Image
                src={`${IMAGE_DIR}/records-trader-laptop.webp`}
                alt="Person working on a laptop beside several monitors"
                fill
                sizes="(min-width: 1024px) 494px, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>

          <div className="mt-[44px] flex flex-wrap items-center justify-between gap-3 lg:mt-[64px]">
            <div className="flex flex-wrap items-center gap-x-[16px] gap-y-1">
              <p
                aria-live="polite"
                className="text-[18px] font-semibold leading-[28px] text-[#171334]"
              >
                {visible.length} {visible.length === 1 ? "record" : "records"}
                {topic && ` in ${topic}`}, by date{" "}
                {sortKey === "changed" ? "of change" : "first published"}
              </p>
              {topic && (
                <button
                  type="button"
                  onClick={() => setTopic(null)}
                  className="cursor-pointer text-[16px] font-semibold text-[#5a43ea] hover:underline"
                >
                  Show all topics
                </button>
              )}
            </div>
            <Badge>Sample records</Badge>
          </div>

          <ul className="mt-[24px] grid grid-cols-1 gap-[22px] lg:grid-cols-2">
            {visible.map((item, idx) => {
              const isOpen = item.title === openTitle;
              const panelId = `record-change-${idx}`;
              return (
                <li
                  key={item.title}
                  className="grid min-h-[190px] grid-cols-[96px_minmax(0,1fr)] overflow-hidden rounded-[16px] bg-white shadow-[0px_10px_30px_0px_rgba(23,19,52,0.07)] sm:grid-cols-[150px_minmax(0,1fr)]"
                >
                  <div className="relative">
                    <Image
                      src={`${IMAGE_DIR}/${item.image}.webp`}
                      alt=""
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-4 py-[22px] sm:px-[24px]">
                    <div className="flex flex-wrap items-center gap-x-[18px] gap-y-1">
                      <Badge tone={labelTone[item.label]}>{item.label}</Badge>
                      <span className="text-[15px] font-semibold text-[#171334]">
                        {formatDate(item.changed)}
                      </span>
                    </div>
                    <h3 className="mt-[10px] text-[20px] font-semibold leading-[27px] text-[#171334]">
                      {item.title}
                    </h3>
                    <p className="mt-[3px] text-[14.5px] leading-[22px] text-[#56637a]">
                      {item.topic}. First published {formatDate(item.published)}
                    </p>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenTitle(isOpen ? null : item.title)}
                      className="mt-[10px] cursor-pointer text-[16px] font-semibold leading-[25px] text-[#5a43ea] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a43ea]"
                    >
                      What changed?
                    </button>
                    <p
                      id={panelId}
                      hidden={!isOpen}
                      className="mt-[4px] text-[15px] leading-[23px] text-[#46566d]"
                    >
                      {item.change}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}
