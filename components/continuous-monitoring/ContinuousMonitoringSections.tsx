"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BellOff,
  SlidersHorizontal,
  LogOut,
  MailCheck,
  ArrowRight,
} from "lucide-react";

type LabelFilter =
  | "All"
  | "New"
  | "Updated"
  | "Unchanged"
  | "Unavailable"
  | "Withdrawn"
  | "Not yet assessed";

type DiffTab = "All fields" | "Changed fields only";

type RelevanceTab =
  | "Not yet assessed"
  | "Relevant"
  | "Not relevant"
  | "Not enough evidence";

type ReviewFilter = "All" | "Not reviewed" | "Reviewed" | "Put aside";
type OrderFilter = "Newest first" | "Oldest first";

const LABEL_FILTERS: LabelFilter[] = [
  "All",
  "New",
  "Updated",
  "Unchanged",
  "Unavailable",
  "Withdrawn",
  "Not yet assessed",
];

const CHANGE_RECORDS: Array<{
  title: string;
  source: string;
  label: Exclude<LabelFilter, "All">;
  summary: string;
}> = [
  {
    title: "Rent bulletin",
    source: "Example Statistics Office, version 2",
    label: "Updated",
    summary: "Version 2 replaced version 1 on June 18.",
  },
  {
    title: "Landlord registry",
    source: "Example City Council",
    label: "New",
    summary: "First seen on June 15. Not part of your baseline.",
  },
  {
    title: "Tenant survey 2026",
    source: "Example Housing Charity",
    label: "Unchanged",
    summary: "Successfully checked on June 20. Same edition as before.",
  },
  {
    title: "Housing permits",
    source: "Example City Council",
    label: "Unavailable",
    summary:
      "The site did not respond on June 20. We cannot say whether anything changed.",
  },
  {
    title: "Rent forecast 2027",
    source: "Example Research Group",
    label: "Withdrawn",
    summary:
      "Removed by its publisher on June 17. Withdrawn does not mean false.",
  },
  {
    title: "Rent definitions note",
    source: "Example Statistics Office",
    label: "Not yet assessed",
    summary: "A change was found. Nobody has decided whether it matters.",
  },
];

const DIFF_ROWS = [
  {
    field: "Annual rent change",
    v1: "3.8%",
    v2: "3.8%",
    status: "Same" as const,
  },
  {
    field: "Month described",
    v1: "May 2026",
    v2: "April 2026",
    status: "Changed" as const,
  },
  {
    field: "Published",
    v1: "Jun 4, 2026",
    v2: "Jun 18, 2026",
    status: "Changed" as const,
  },
  {
    field: "Where to look",
    v1: "Table 1",
    v2: "Table 1",
    status: "Same" as const,
  },
  {
    field: "Footnote",
    v1: "None",
    v2: '"Month label corrected."',
    status: "Changed" as const,
  },
  {
    field: "Area covered",
    v1: "Example City",
    v2: "Example City",
    status: "Same" as const,
  },
];

const RELEVANCE_CONTENT: Record<
  RelevanceTab,
  {
    badge: string;
    heading: string;
    body: string;
    claim: string;
    link: string;
    reviewer: string;
  }
> = {
  "Not yet assessed": {
    badge: "Not yet assessed",
    heading: "The month in the rent bulletin changed.",
    body: "Software found the difference. It cannot tell whether the change affects your conclusion.",
    claim: "Rents rose 3.8% in the year to May",
    link: "The claim cites this bulletin",
    reviewer: "Nobody yet",
  },
  Relevant: {
    badge: "Relevant",
    heading: "The shifted reference period may affect the claim.",
    body: "A reviewer marked this edit as relevant because the claim cites a specific year-end period.",
    claim: "Rents rose 3.8% in the year to May",
    link: "Marked for reassessment against version 2",
    reviewer: "Assigned to lead analyst",
  },
  "Not relevant": {
    badge: "Not relevant",
    heading: "The label correction did not alter the conclusion.",
    body: "A reviewer recorded that the footnote change does not invalidate the baseline finding.",
    claim: "Rents rose 3.8% in the year to May",
    link: "Kept on baseline reference",
    reviewer: "Recorded by reviewer",
  },
  "Not enough evidence": {
    badge: "Not enough evidence",
    heading: "Supporting tables are needed before deciding.",
    body: "The summary changed, but the underlying methodology note has not been inspected.",
    claim: "Rents rose 3.8% in the year to May",
    link: "Awaiting full edition check",
    reviewer: "Pending second check",
  },
};

const CHECK_HISTORY = [
  {
    source: "Rent bulletin",
    inScope: "Yes",
    lastTried: "Jun 20, 06:00 UTC",
    lastSucceeded: "Jun 20, 06:00 UTC",
    status: "Updated",
    emphasis: false,
  },
  {
    source: "Tenant survey 2026",
    inScope: "Yes",
    lastTried: "Jun 20, 06:00 UTC",
    lastSucceeded: "Jun 20, 06:00 UTC",
    status: "Unchanged",
    emphasis: false,
  },
  {
    source: "Housing permits",
    inScope: "Yes",
    lastTried: "Jun 20, 06:00 UTC",
    lastSucceeded: "Jun 14, 06:00 UTC",
    status: "Unknown since Jun 14",
    emphasis: true,
  },
  {
    source: "Private rental listings",
    inScope: "No",
    lastTried: "Never",
    lastSucceeded: "Never",
    status: "Not monitored",
    emphasis: false,
  },
];

const TIME_DEFINITIONS = [
  {
    term: "Published",
    description: "When the source made it public.",
  },
  {
    term: "Period described",
    description: "The month or year the figures cover.",
  },
  {
    term: "Detected",
    description: "When a check first saw the change.",
  },
  {
    term: "Next check",
    description: "Shown only when a schedule has been approved.",
  },
];

const QUIET_LIST_ITEMS: Array<{
  id: string;
  date: string;
  title: string;
  subtitle: string;
  state: "Not opened" | "Opened";
  status: Exclude<ReviewFilter, "All">;
  order: number;
}> = [
  {
    id: "1",
    date: "Jun 20",
    title: "Housing permits could not be reached",
    subtitle: "Last successful check was June 14.",
    state: "Not opened",
    status: "Not reviewed",
    order: 4,
  },
  {
    id: "2",
    date: "Jun 18",
    title: "Rent bulletin has a version 2",
    subtitle: "The month it describes has changed.",
    state: "Opened",
    status: "Reviewed",
    order: 3,
  },
  {
    id: "3",
    date: "Jun 17",
    title: "Rent forecast was withdrawn",
    subtitle: "It was background, not cited in the claim.",
    state: "Not opened",
    status: "Put aside",
    order: 2,
  },
  {
    id: "4",
    date: "Jun 15",
    title: "Landlord registry is new",
    subtitle: "It may cover rentals the bulletin misses.",
    state: "Opened",
    status: "Not reviewed",
    order: 1,
  },
];

const NOTIFICATION_RULES = [
  {
    title: "Off until you say yes.",
    description: "Each channel would need its own permission.",
    icon: BellOff,
  },
  {
    title: "You set the pace.",
    description: "You could choose how often, or pause.",
    icon: SlidersHorizontal,
  },
  {
    title: "Leaving is easy.",
    description: "Every message would have a way to stop.",
    icon: LogOut,
  },
  {
    title: "Sent is not the same as read.",
    description: "A message would never mark your review as done.",
    icon: MailCheck,
  },
];

const SOURCE_METADATA = [
  { label: "Publisher", value: "Example Statistics Office" },
  { label: "Where to look", value: "Table 1, row 1" },
  { label: "Replaces", value: "Version 1, June 4, 2026" },
  { label: "Published", value: "Jun 18, 2026, 09:00 UTC" },
  { label: "Applies to", value: "Example City, private rentals" },
  { label: "Access", value: "Public. Short quotes allowed" },
  { label: "Effect on claim", value: "Updates it" },
];

function getLabelBadgeClass(label: Exclude<LabelFilter, "All">) {
  switch (label) {
    case "Updated":
      return "bg-[#E8E4FF] text-[#4A34C9]";
    case "New":
      return "bg-[#DCFCE7] text-[#166534]";
    case "Unchanged":
      return "border border-[#CBD5E1] bg-white text-[#475569]";
    case "Unavailable":
      return "bg-[#FDF0CF] text-[#7A5400]";
    case "Withdrawn":
      return "bg-[#FEE2E2] text-[#991B1B]";
    case "Not yet assessed":
      return "bg-[#6F5BFF] text-white";
  }
}

export default function ContinuousMonitoringSections() {
  const [labelFilter, setLabelFilter] = useState<LabelFilter>("All");
  const [diffTab, setDiffTab] = useState<DiffTab>("All fields");
  const [relevanceTab, setRelevanceTab] =
    useState<RelevanceTab>("Not yet assessed");
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("All");
  const [orderFilter, setOrderFilter] = useState<OrderFilter>("Newest first");

  const filteredRecords = useMemo(() => {
    if (labelFilter === "All") return CHANGE_RECORDS;
    return CHANGE_RECORDS.filter((item) => item.label === labelFilter);
  }, [labelFilter]);

  const visibleDiffRows = useMemo(() => {
    if (diffTab === "All fields") return DIFF_ROWS;
    return DIFF_ROWS.filter((row) => row.status === "Changed");
  }, [diffTab]);

  const filteredQuietItems = useMemo(() => {
    const base =
      reviewFilter === "All"
        ? QUIET_LIST_ITEMS
        : QUIET_LIST_ITEMS.filter((item) => item.status === reviewFilter);
    return [...base].sort((a, b) =>
      orderFilter === "Newest first" ? b.order - a.order : a.order - b.order,
    );
  }, [reviewFilter, orderFilter]);

  const activeRelevance = RELEVANCE_CONTENT[relevanceTab];

  return (
    <>
      {/* 4. Six change labels (white section bg) */}
      <section
        id="types-of-change"
        className="w-full bg-white text-[#1A1238] antialiased"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-2xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              &ldquo;Nothing changed&rdquo; and &ldquo;we could not check&rdquo;
              are different answers.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              Six labels say exactly what happened to a source. Filter the
              examples to see how each one is used.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F2F0FA] p-1">
              {LABEL_FILTERS.map((filter) => {
                const active = filter === labelFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setLabelFilter(filter)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? "bg-white text-[#5B45E0] shadow-xs"
                        : "text-[#55596B] hover:text-[#1A1238]"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <span className="rounded-md bg-[#FDF0CF] px-3 py-1.5 text-xs font-semibold text-[#7A5400]">
              Illustrative records
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3]">
            {filteredRecords.map((record) => (
              <div
                key={record.title}
                className="grid grid-cols-1 items-center gap-3 py-5 md:grid-cols-[260px_160px_1fr] md:gap-6"
              >
                <div>
                  <p className="text-sm font-bold text-[#1A1238]">
                    {record.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6F80]">
                    {record.source}
                  </p>
                </div>
                <div>
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${getLabelBadgeClass(
                      record.label,
                    )}`}
                  >
                    {record.label}
                  </span>
                </div>
                <p className="text-sm text-[#55596B]">{record.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Edit diff table (soft lavender-tinted section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
              See the edit, not only the alert.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              The rent figure did not move. The month it describes did, and that
              may matter more.
            </p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEAF3] px-5 py-4 sm:px-6">
              <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
                {(["All fields", "Changed fields only"] as DiffTab[]).map(
                  (tab) => {
                    const active = tab === diffTab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setDiffTab(tab)}
                        className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                          active
                            ? "bg-white text-[#5B45E0] shadow-xs"
                            : "text-[#55596B] hover:text-[#1A1238]"
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  },
                )}
              </div>

              <span className="rounded-md bg-[#FDF0CF] px-3 py-1.5 text-xs font-semibold text-[#7A5400]">
                Illustrative
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-[#F8F7FC] text-xs font-semibold text-[#55596B]">
                    <th className="px-6 py-3.5">Field</th>
                    <th className="px-6 py-3.5">Version 1, in your baseline</th>
                    <th className="px-6 py-3.5">Version 2, now</th>
                    <th className="px-6 py-3.5 text-right" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAF3]">
                  {visibleDiffRows.map((row) => {
                    const isChanged = row.status === "Changed";
                    return (
                      <tr
                        key={row.field}
                        className={isChanged ? "bg-[#FFFBEB]/80" : "bg-white"}
                      >
                        <td className="px-6 py-4 font-semibold text-[#1A1238]">
                          {row.field}
                        </td>
                        <td className="px-6 py-4 text-[#55596B]">{row.v1}</td>
                        <td
                          className={`px-6 py-4 ${
                            isChanged
                              ? "font-semibold text-[#1A1238]"
                              : "text-[#55596B]"
                          }`}
                        >
                          {row.v2}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {isChanged ? (
                            <span className="inline-flex rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                              Changed
                            </span>
                          ) : (
                            <span className="inline-flex rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#475569]">
                              Same
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#6B6F80]">
            If a publisher does not allow its text to be shown, only the
            permitted details appear here.
          </p>
        </div>
      </section>

      {/* 6. Does it matter? (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/continuous-monitoring/4.png"
                  alt="Analyst typing while reviewing monitoring records"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="max-w-xl text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
                Does it matter? That depends on your question.
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#55596B]">
                A change found by software starts as &ldquo;not yet
                assessed&rdquo;. It only becomes relevant when a person reads it
                and says why.
              </p>

              <div className="mt-7 inline-flex flex-wrap gap-1 rounded-xl bg-[#F2F0FA] p-1">
                {(
                  [
                    "Not yet assessed",
                    "Relevant",
                    "Not relevant",
                    "Not enough evidence",
                  ] as RelevanceTab[]
                ).map((tab) => {
                  const active = tab === relevanceTab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRelevanceTab(tab)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "bg-white text-[#5B45E0] shadow-xs"
                          : "text-[#55596B] hover:text-[#1A1238]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl bg-[#F8F7FC] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-md bg-[#6F5BFF] px-3 py-1 text-xs font-semibold text-white">
                    {activeRelevance.badge}
                  </span>
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#1A1238]">
                  {activeRelevance.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55596B]">
                  {activeRelevance.body}
                </p>

                <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3] text-sm">
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[120px_1fr]">
                    <dt className="text-[#6B6F80]">Your claim</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeRelevance.claim}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[120px_1fr]">
                    <dt className="text-[#6B6F80]">Link</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeRelevance.link}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[120px_1fr]">
                    <dt className="text-[#6B6F80]">Reviewer</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeRelevance.reviewer}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-4 text-xs text-[#6B6F80]">
                No label here predicts a price or tells you what to do with an
                investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Last tried vs last succeeded (soft lavender-tinted section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
              Last tried and last succeeded are two different times.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              &ldquo;Continuous&rdquo; does not mean every source, every second.
              This table shows what was reached, and what was not.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ECEAF3] text-xs font-semibold text-[#55596B]">
                    <th className="px-6 py-4">Source</th>
                    <th className="px-6 py-4">In scope?</th>
                    <th className="px-6 py-4">Last tried</th>
                    <th className="px-6 py-4">Last succeeded</th>
                    <th className="px-6 py-4">What we can say</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAF3]">
                  {CHECK_HISTORY.map((row) => (
                    <tr key={row.source}>
                      <td className="px-6 py-4 font-bold text-[#1A1238]">
                        {row.source}
                      </td>
                      <td className="px-6 py-4 text-[#55596B]">
                        {row.inScope}
                      </td>
                      <td className="px-6 py-4 text-[#55596B]">
                        {row.lastTried}
                      </td>
                      <td
                        className={`px-6 py-4 ${
                          row.emphasis
                            ? "font-bold text-[#1A1238]"
                            : "text-[#55596B]"
                        }`}
                      >
                        {row.lastSucceeded}
                      </td>
                      <td className="px-6 py-4">
                        {row.status === "Updated" && (
                          <span className="inline-flex rounded-md bg-[#E8E4FF] px-2.5 py-1 text-xs font-semibold text-[#4A34C9]">
                            Updated
                          </span>
                        )}
                        {row.status === "Unchanged" && (
                          <span className="inline-flex rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#475569]">
                            Unchanged
                          </span>
                        )}
                        {row.status === "Unknown since Jun 14" && (
                          <span className="inline-flex rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
                            Unknown since Jun 14
                          </span>
                        )}
                        {row.status === "Not monitored" && (
                          <span className="inline-flex rounded-md bg-[#FEE2E2] px-2.5 py-1 text-xs font-semibold text-[#991B1B]">
                            Not monitored
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TIME_DEFINITIONS.map((item) => (
              <div key={item.term}>
                <h3 className="text-sm font-bold text-[#1A1238]">
                  {item.term}
                </h3>
                <p className="mt-1 text-sm text-[#55596B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-[#6B6F80]">
            <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 font-semibold text-[#7A5400]">
              Illustrative times
            </span>
            <span>
              Which sources Talvrin will check, and how often, has not been
              confirmed.
            </span>
          </div>
        </div>
      </section>

      {/* 8. A quiet list, in date order (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
                A quiet list, in date order.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#55596B]">
                No red badges and no countdowns. Opening an item does not mark
                it as reviewed, and putting it aside does not settle it.
              </p>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <div className="relative aspect-[16/9] w-full max-w-md overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/continuous-monitoring/5.png"
                  alt="Team reviewing evidence records together"
                  fill
                  sizes="(max-width: 1024px) 100vw, 448px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
                {(
                  [
                    "All",
                    "Not reviewed",
                    "Reviewed",
                    "Put aside",
                  ] as ReviewFilter[]
                ).map((filter) => {
                  const active = filter === reviewFilter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setReviewFilter(filter)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? "bg-white text-[#5B45E0] shadow-xs"
                          : "text-[#55596B] hover:text-[#1A1238]"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
                {(["Newest first", "Oldest first"] as OrderFilter[]).map(
                  (order) => {
                    const active = order === orderFilter;
                    return (
                      <button
                        key={order}
                        type="button"
                        onClick={() => setOrderFilter(order)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                          active
                            ? "bg-white text-[#5B45E0] shadow-xs"
                            : "text-[#55596B] hover:text-[#1A1238]"
                        }`}
                      >
                        {order}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <span className="rounded-md bg-[#FDF0CF] px-3 py-1.5 text-xs font-semibold text-[#7A5400]">
              Read-only example
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3]">
            {filteredQuietItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 items-center gap-3 py-5 md:grid-cols-[80px_1fr_140px_140px] md:gap-4"
              >
                <span className="text-sm text-[#6B6F80]">{item.date}</span>
                <div>
                  <p className="text-sm font-bold text-[#1A1238]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6F80]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#6B6F80] md:text-right">
                  {item.state}
                </span>
                <div className="md:text-right">
                  {item.status === "Reviewed" && (
                    <span className="inline-flex rounded-md bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                      Reviewed
                    </span>
                  )}
                  {item.status === "Not reviewed" && (
                    <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                      Not reviewed
                    </span>
                  )}
                  {item.status === "Put aside" && (
                    <span className="inline-flex rounded-md border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#475569]">
                      Put aside
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. No surprise calls (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/continuous-monitoring/6.png"
                  alt="Participant raising a hand during a review briefing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-flex rounded-md border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#475569]">
                Not yet confirmed
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
                No surprise calls.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#55596B]">
                Email, text and push notifications have not been confirmed, so
                there is nothing to switch on here. If any are released, these
                rules should come first.
              </p>

              <ul className="mt-7 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3]">
                {NOTIFICATION_RULES.map((rule) => {
                  const Icon = rule.icon;
                  return (
                    <li
                      key={rule.title}
                      className="flex items-start gap-4 py-4 text-sm"
                    >
                      <Icon
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#6F5BFF]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <p className="leading-relaxed text-[#55596B]">
                        <span className="font-bold text-[#1A1238]">
                          {rule.title}
                        </span>{" "}
                        {rule.description}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Source metadata (soft lavender-tinted section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
                A change is only as good as its source.
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#55596B]">
                Every change should carry the publisher, the edition and the
                access rules of the document behind it. Then you can check it
                for yourself.
              </p>

              <div className="mt-7 rounded-2xl border border-[#ECEAF3] bg-white p-5 text-sm leading-relaxed text-[#55596B]">
                <span className="font-bold text-[#1A1238]">
                  If access is limited:
                </span>{" "}
                the details stay visible, but protected text does not appear
                here or in any message.
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-6 text-sm font-semibold text-[#5B45E0]">
                <Link
                  href="#how-sources-are-verified"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#4A34C9]"
                >
                  How sources are verified
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#evidence-standards"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#4A34C9]"
                >
                  Evidence standards
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E6E4F0] bg-white p-6 shadow-xs sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-md bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                    Original source
                  </span>
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#1A1238]">
                  Rent bulletin, version 2
                </h3>

                <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3] text-sm">
                  {SOURCE_METADATA.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[170px_1fr]"
                    >
                      <dt className="text-[#6B6F80]">{row.label}</dt>
                      <dd className="font-semibold text-[#1A1238]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
