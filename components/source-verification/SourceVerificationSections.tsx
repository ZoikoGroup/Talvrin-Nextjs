"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Minus,
  Scale,
  HelpCircle,
  FileCheck2,
  Layers,
  Sparkles,
  Pencil,
} from "lucide-react";

type CitationQuestionKey =
  | "Who published it?"
  | "Which edition is this?"
  | "Where exactly does it say so?"
  | "How does it relate to the claim?";

type SourceTypeKey = "Original document" | "Report about it" | "Unnamed source";

type StudyDateKey = "Apr 2026" | "May 2026" | "Jul 2026";

type StanceFilter =
  | "All"
  | "Supports"
  | "Contradicts"
  | "Updates"
  | "Adds context"
  | "Not enough";

type CheckKey =
  | "Who published it"
  | "Exact place"
  | "Edition"
  | "Who it applies to"
  | "Permission to quote"
  | "A second source";

type AccessLevelKey =
  | "Public"
  | "Entitled"
  | "Details only"
  | "Restricted"
  | "Unavailable";

const SIX_QUESTIONS = [
  {
    num: "1",
    question: "What is the question?",
    description: "Write down the claim, the place and the date you care about.",
    cta: "Break down a claim",
    href: "#break-down-claim",
  },
  {
    num: "2",
    question: "Where did it come from?",
    description:
      "Find the document that said it first, not the page that repeated it.",
    cta: "Identify a source",
    href: "#identify-source",
  },
  {
    num: "3",
    question: "May I use it?",
    description:
      "Check who published it and whether you may read, quote or share it.",
    cta: "See access levels",
    href: "#access-levels",
  },
  {
    num: "4",
    question: "Was it in force then?",
    description: "Match the edition to the date you are studying.",
    cta: "Match dates and versions",
    href: "#match-dates",
  },
  {
    num: "5",
    question: "What does it do to the claim?",
    description: "It may support it, contradict it or only add background.",
    cta: "Compare relationships",
    href: "#compare-relationships",
  },
  {
    num: "6",
    question: "What is still open?",
    description: "List what you could not check, so others can see it.",
    cta: "Read check results",
    href: "#check-results",
  },
];

const CITATION_QUESTIONS: Record<
  CitationQuestionKey,
  { summary?: string; highlightSection: "who" | "deadline" | "submit" }
> = {
  "Who published it?": {
    summary: "Issued by Example Regulator (Example Country).",
    highlightSection: "who",
  },
  "Which edition is this?": {
    summary: "Version 2, published June 10, 2026. Replaces version 1.",
    highlightSection: "who",
  },
  "Where exactly does it say so?": {
    summary:
      "Section 2, first sentence. A link to the whole document would not be enough.",
    highlightSection: "deadline",
  },
  "How does it relate to the claim?": {
    summary: "Directly sets the 20-day reserve reporting window.",
    highlightSection: "submit",
  },
};

const SOURCE_TYPES: Array<{
  key: SourceTypeKey;
  subtitle: string;
  image: string;
  alt: string;
  heading: string;
  body: string;
  stillAsk: string;
  fields: Array<{ label: string; value: string }>;
}> = [
  {
    key: "Original document",
    subtitle: "The regulator's own notice",
    image: "/images/solutions/source-verification/2.png",
    alt: "Researchers reviewing printed notices at a table",
    heading: "It speaks for itself.",
    body: "The publisher is the one who made the decision or measured the figure. Use it for what was decided, in its own words.",
    stillAsk: "Is this the right edition, and does it cover your case?",
    fields: [
      { label: "Title", value: "Notice 14: Reserve reporting" },
      { label: "Publisher", value: "Example Regulator" },
      { label: "Author", value: "Same as publisher" },
      { label: "Why this type", value: "Issued by the body that set the rule" },
      { label: "Original", value: "Link available" },
    ],
  },
  {
    key: "Report about it",
    subtitle: "A news story or summary",
    image: "/images/solutions/source-verification/3.png",
    alt: "Researcher reading a report on a laptop at home",
    heading: "A second lens, not the rule.",
    body: "Summaries can translate jargon, but they can also compress dates, caveats, or scope limits.",
    stillAsk: "Can you trace every number back to the original notice?",
    fields: [
      { label: "Title", value: "Briefing on Notice 14" },
      { label: "Publisher", value: "Example Wire Service" },
      { label: "Author", value: "Desk reporter" },
      { label: "Why this type", value: "Secondary commentary on the notice" },
      { label: "Original", value: "Reference linked" },
    ],
  },
  {
    key: "Unnamed source",
    subtitle: "Someone who is not identified",
    image: "/images/solutions/source-verification/4.png",
    alt: "Analyst speaking beside glass partitions",
    heading: "Identity is missing from the record.",
    body: "Without a named author or verified mandate, you cannot confirm authority, access, or edition.",
    stillAsk: "What corroborating record can verify this claim?",
    fields: [
      { label: "Title", value: "Unattributed note on reporting" },
      { label: "Publisher", value: "Not named" },
      { label: "Author", value: "Withheld" },
      { label: "Why this type", value: "No verifiable issuer on file" },
      { label: "Original", value: "Not available" },
    ],
  },
];

const STUDY_DATES: Record<
  StudyDateKey,
  {
    cursorPercent: number;
    heading: string;
    detail: string;
  }
> = {
  "Apr 2026": {
    cursorPercent: 28,
    heading: "Version 1 applied",
    detail: "The deadline was 30 days after each quarter.",
  },
  "May 2026": {
    cursorPercent: 44,
    heading: "Version 1 applied",
    detail: "The deadline was 30 days after each quarter.",
  },
  "Jul 2026": {
    cursorPercent: 78,
    heading: "Version 2 in force",
    detail: "Firms must send their reserve report within 20 days of the month.",
  },
};

const DATE_DEFINITIONS = [
  { term: "Published", text: "When the source made it public." },
  { term: "In force", text: "When its rules or figures apply." },
  { term: "Retrieved", text: "When it was collected. This may be later." },
  {
    term: "Unknown",
    text: "If a date or time zone is missing, we say so. We do not guess.",
  },
];

const REVISION_LOG = [
  {
    date: "Jul 1, 2026",
    badge: "In force",
    badgeClass: "bg-[#DCFCE7] text-[#166534]",
    text: "Version 2 took effect. Version 1 stopped applying to new reports.",
  },
  {
    date: "Jun 10, 2026",
    badge: "Updated",
    badgeClass: "bg-[#E8E4FF] text-[#4A34C9]",
    text: "Version 2 published. Section 2 changed. Sections 1 and 3 did not.",
  },
  {
    date: "Mar 3, 2026",
    badge: "New",
    badgeClass: "border border-[#CBD5E1] bg-white text-[#475569]",
    text: "Version 1 published.",
  },
];

const STANCE_FILTERS: StanceFilter[] = [
  "All",
  "Supports",
  "Contradicts",
  "Updates",
  "Adds context",
  "Not enough",
];

const STANCE_SOURCES: Array<{
  title: string;
  location: string;
  stance: Exclude<StanceFilter, "All">;
  summary: string;
}> = [
  {
    title: "Notice 14, version 2",
    location: "Example Regulator, section 2",
    stance: "Supports",
    summary: "States the 20-day deadline directly.",
  },
  {
    title: "Industry bulletin 9",
    location: "Example Trade Body, page 3",
    stance: "Contradicts",
    summary:
      "Gives the deadline as 25 days. Published after version 2, so the difference needs an answer.",
  },
  {
    title: "Notice 14, version 2",
    location: "Example Regulator, front page",
    stance: "Updates",
    summary: "Replaces version 1, which set 30 days.",
  },
  {
    title: "Reporting guide",
    location: "Example Regulator, chapter 1",
    stance: "Adds context",
    summary:
      "Explains how days are counted. It does not mention this deadline.",
  },
  {
    title: "Conference slide",
    location: "Author not named",
    stance: "Not enough",
    summary: "No date and no source, so the link cannot be established.",
  },
];

const CHECK_DETAILS: Record<
  CheckKey,
  {
    statusText: string;
    statusClass: string;
    badge: string;
    heading: string;
    body: string;
    callouts: string;
    done: string;
    stillOpen: string;
    nextStep: string;
    icon: "check" | "minus" | "scale" | "help";
  }
> = {
  "Who published it": {
    statusText: "Checked",
    statusClass: "text-[#166534]",
    badge: "Checked",
    heading: "Publisher identity is confirmed",
    body: "Notice 14 was issued by Example Regulator under its statutory mandate.",
    callouts: "Publisher matches the official registry entry.",
    done: "Example Regulator verified",
    stillOpen: "None for this check",
    nextStep: "Proceed to edition verification",
    icon: "check",
  },
  "Exact place": {
    statusText: "Checked",
    statusClass: "text-[#166534]",
    badge: "Checked",
    heading: "Section 2, first sentence located",
    body: "The 20-day reporting requirement appears in the opening clause of section 2.",
    callouts: "Pinpoint citation recorded alongside the document URL.",
    done: "Section 2, sentence 1",
    stillOpen: "None for this check",
    nextStep: "Confirm edition applicability",
    icon: "check",
  },
  Edition: {
    statusText: "Checked",
    statusClass: "text-[#166534]",
    badge: "Checked",
    heading: "Version 2 supersedes version 1",
    body: "Version 2 was published June 10, 2026 and took effect July 1, 2026.",
    callouts: "Earlier research referencing version 1 remains preserved.",
    done: "Version 2 edition confirmed",
    stillOpen: "None for this check",
    nextStep: "Review scope and exemptions",
    icon: "check",
  },
  "Who it applies to": {
    statusText: "Partly checked",
    statusClass: "text-[#7A5400]",
    badge: "Partly checked",
    heading: "One group is unclear",
    body: "Banks are clearly covered. The notice does not say whether branches of foreign banks are.",
    callouts: "those branches are exempt.",
    done: "Banks based in Example Country",
    stillOpen: "Branches of foreign banks",
    nextStep: "Look for the regulator's guidance",
    icon: "minus",
  },
  "Permission to quote": {
    statusText: "Restricted",
    statusClass: "text-[#5B45E0]",
    badge: "Restricted",
    heading: "Short quotes only",
    body: "Publisher terms allow brief excerpts with attribution; full redistribution is not permitted.",
    callouts: "Keep excerpts concise in shared notes.",
    done: "Quote rule recorded",
    stillOpen: "Bulk export approval",
    nextStep: "Check entitlement terms before sharing",
    icon: "scale",
  },
  "A second source": {
    statusText: "Unresolved",
    statusClass: "text-[#6B6F80]",
    badge: "Unresolved",
    heading: "No independent corroboration yet",
    body: "Industry bulletin 9 conflicts with the 20-day figure and requires a primary follow-up.",
    callouts: "Disagreement stays visible rather than hidden.",
    done: "Conflict logged",
    stillOpen: "Reconciliation with bulletin 9",
    nextStep: "Request clarifying guidance",
    icon: "help",
  },
};

const ACCESS_LEVELS: Record<
  AccessLevelKey,
  {
    subtitle: string;
    title: string;
    publisher: string;
    date: string;
    text: string;
    download: string;
    whatYouCanDo: string;
  }
> = {
  Public: {
    subtitle: "Anyone can read it.",
    title: "Shown",
    publisher: "Shown",
    date: "Shown",
    text: "Shown",
    download: "Allowed",
    whatYouCanDo: "Open the original and quote it with a citation.",
  },
  Entitled: {
    subtitle: "Available to approved subscribers.",
    title: "Shown",
    publisher: "Shown",
    date: "Shown",
    text: "Shown with entitlement",
    download: "Restricted",
    whatYouCanDo:
      "Read inside your licensed session; keep quotes within terms.",
  },
  "Details only": {
    subtitle: "Metadata is visible; full text is not.",
    title: "Shown",
    publisher: "Shown",
    date: "Shown",
    text: "Withheld",
    download: "Not allowed",
    whatYouCanDo: "Cite the metadata and note that full text was not opened.",
  },
  Restricted: {
    subtitle: "Access requires separate approval.",
    title: "Shown",
    publisher: "Shown",
    date: "Date withheld",
    text: "Not shown",
    download: "Not allowed",
    whatYouCanDo:
      "Record the existence of the source without reproducing text.",
  },
  Unavailable: {
    subtitle: "Could not be reached or retrieved.",
    title: "Last known title",
    publisher: "Last known",
    date: "Unknown",
    text: "Not available",
    download: "Not allowed",
    whatYouCanDo: "Mark as unresolved and re-check on the next cycle.",
  },
};

const COVERAGE_GAP_ROWS = [
  {
    market: "Example Market A",
    rules: "Covered",
    stats: "Covered",
    filings: "Partial",
    gap: "Filings before 2020 are missing",
  },
  {
    market: "Example Market B",
    rules: "Partial",
    stats: "Covered",
    filings: "Unknown",
    gap: "Local-language notices not translated",
  },
  {
    market: "Example Market C",
    rules: "Not covered",
    stats: "Partial",
    filings: "Restricted",
    gap: "No rules or notices collected",
  },
];

const TEXT_KINDS = [
  {
    title: "Source material",
    quote: '"Firms must send their reserve report within 20 days."',
    badge: "Evidence",
    badgeClass: "bg-[#DCFCE7] text-[#166534]",
    icon: FileCheck2,
  },
  {
    title: "Talvrin analysis",
    quote: "The change shortens the wait for data by at least 10 days.",
    badge: "Our reading",
    badgeClass: "bg-[#E8E4FF] text-[#4A34C9]",
    icon: Layers,
  },
  {
    title: "AI-assisted summary",
    quote: "The regulator now wants reports sooner and more often.",
    badge: "Not a source",
    badgeClass: "bg-[#FDF0CF] text-[#7A5400]",
    icon: Sparkles,
  },
  {
    title: "Researcher's note",
    quote: "Ask whether this affects our March comparison.",
    badge: "Private view",
    badgeClass: "border border-[#CBD5E1] bg-white text-[#475569]",
    icon: Pencil,
  },
];

function getStanceBadgeClass(stance: Exclude<StanceFilter, "All">) {
  switch (stance) {
    case "Supports":
      return "bg-[#DCFCE7] text-[#166534]";
    case "Contradicts":
      return "bg-[#FEE2E2] text-[#991B1B]";
    case "Updates":
      return "bg-[#E8E4FF] text-[#4A34C9]";
    case "Adds context":
      return "border border-[#CBD5E1] bg-white text-[#475569]";
    case "Not enough":
      return "bg-[#FDF0CF] text-[#7A5400]";
  }
}

function getCoverageBadgeClass(status: string) {
  switch (status) {
    case "Covered":
      return "bg-[#DCFCE7] text-[#166534]";
    case "Partial":
      return "bg-[#FDF0CF] text-[#7A5400]";
    case "Unknown":
      return "bg-[#E8E4FF] text-[#4A34C9]";
    case "Restricted":
      return "bg-[#FEE2E2] text-[#991B1B]";
    default:
      return "border border-[#CBD5E1] bg-white text-[#475569]";
  }
}

export default function SourceVerificationSections() {
  const [selectedCitationQ, setSelectedCitationQ] =
    useState<CitationQuestionKey>("Where exactly does it say so?");
  const [selectedSourceType, setSelectedSourceType] =
    useState<SourceTypeKey>("Original document");
  const [studyDate, setStudyDate] = useState<StudyDateKey>("May 2026");
  const [stanceFilter, setStanceFilter] = useState<StanceFilter>("All");
  const [selectedCheck, setSelectedCheck] =
    useState<CheckKey>("Who it applies to");
  const [accessLevel, setAccessLevel] = useState<AccessLevelKey>("Public");

  const activeCitation = CITATION_QUESTIONS[selectedCitationQ];
  const activeSourceType =
    SOURCE_TYPES.find((s) => s.key === selectedSourceType) ?? SOURCE_TYPES[0];
  const activeStudyDate = STUDY_DATES[studyDate];
  const activeCheck = CHECK_DETAILS[selectedCheck];
  const activeAccess = ACCESS_LEVELS[accessLevel];

  const filteredStanceSources = useMemo(() => {
    if (stanceFilter === "All") return STANCE_SOURCES;
    return STANCE_SOURCES.filter((item) => item.stance === stanceFilter);
  }, [stanceFilter]);

  return (
    <>
      {/* 1. Six questions to ask any source (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-lg text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Six questions to ask any source.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
              They work in order, and each one links to a fuller explanation
              below. Finishing all six tells you what was checked. It does not
              prove the claim.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3] md:grid-cols-3 md:divide-x md:divide-y-0">
            {[0, 3].map((rowStart) => (
              <div
                key={rowStart}
                className={`grid grid-cols-1 md:col-span-3 md:grid-cols-3 md:divide-x md:divide-[#ECEAF3] ${
                  rowStart === 3 ? "border-t border-[#ECEAF3]" : ""
                }`}
              >
                {SIX_QUESTIONS.slice(rowStart, rowStart + 3).map((item) => (
                  <div
                    key={item.num}
                    className="py-8 md:px-8 first:md:pl-0 last:md:pr-0"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8E4FF] text-sm font-bold text-[#5B45E0]">
                      {item.num}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#1A1238]">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#55596B]">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
                    >
                      {item.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. A claim should lead you to the exact line (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                A claim should lead you to the exact line.
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#55596B] sm:text-base">
                &ldquo;The reporting deadline was cut to 20 days.&rdquo; Choose
                a question to see where the document answers it.
              </p>

              <div className="mt-8 space-y-2.5">
                {(Object.keys(CITATION_QUESTIONS) as CitationQuestionKey[]).map(
                  (q) => {
                    const active = q === selectedCitationQ;
                    return (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setSelectedCitationQ(q)}
                        className={`w-full rounded-xl px-5 py-4 text-left transition-colors ${
                          active
                            ? "border border-[#6F5BFF] bg-white shadow-xs"
                            : "border border-transparent bg-transparent hover:bg-white/70"
                        }`}
                      >
                        <p className="text-sm font-bold text-[#1A1238]">{q}</p>
                        {active && CITATION_QUESTIONS[q].summary && (
                          <p className="mt-1 text-xs leading-relaxed text-[#6B6F80]">
                            {CITATION_QUESTIONS[q].summary}
                          </p>
                        )}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E6E4F0] bg-white p-6 shadow-[6px_8px_0_#EAE7F7] sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#1A1238]">
                      Example Regulator
                    </p>
                    <p className="text-xs text-[#6B6F80]">Example Country</p>
                  </div>
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold tracking-tight text-[#1A1238] sm:text-2xl">
                  Notice 14: Reserve reporting
                </h3>
                <p className="mt-2 text-sm text-[#55596B]">
                  Version 2, published June 10, 2026
                </p>
                <p className="mt-1 text-sm text-[#55596B]">
                  Replaces version 1 of March 3, 2026
                </p>

                <div className="mt-8 space-y-6">
                  <div
                    className={`rounded-xl p-4 transition-colors ${
                      activeCitation.highlightSection === "who"
                        ? "border border-[#D9A72A] bg-[#FDF0CF]/70"
                        : ""
                    }`}
                  >
                    <h4 className="text-sm font-bold text-[#1A1238]">
                      1. Who this covers
                    </h4>
                    <div className="mt-2.5 space-y-2">
                      <div className="h-2.5 w-full rounded-full bg-[#ECEAF3]" />
                      <div className="h-2.5 w-4/5 rounded-full bg-[#ECEAF3]" />
                    </div>
                  </div>

                  <div
                    className={`rounded-xl p-4 transition-colors ${
                      activeCitation.highlightSection === "deadline"
                        ? "border border-[#D9A72A] bg-[#FDF0CF]/70"
                        : ""
                    }`}
                  >
                    <h4 className="text-sm font-bold text-[#1A1238]">
                      2. Deadline
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#1A1238]">
                      Firms must send their reserve report within 20 days of the
                      end of each month.
                    </p>
                  </div>

                  <div
                    className={`rounded-xl p-4 transition-colors ${
                      activeCitation.highlightSection === "submit"
                        ? "border border-[#D9A72A] bg-[#FDF0CF]/70"
                        : ""
                    }`}
                  >
                    <h4 className="text-sm font-bold text-[#1A1238]">
                      3. How to submit
                    </h4>
                    <div className="mt-2.5 space-y-2">
                      <div className="h-2.5 w-full rounded-full bg-[#ECEAF3]" />
                      <div className="h-2.5 w-5/6 rounded-full bg-[#ECEAF3]" />
                      <div className="h-2.5 w-3/5 rounded-full bg-[#ECEAF3]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Who is speaking, and how close are they? (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
              Who is speaking, and how close are they?
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              A source&rsquo;s type tells you how near it is to the event. It
              does not tell you that the source is right.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SOURCE_TYPES.map((item) => {
              const active = item.key === selectedSourceType;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setSelectedSourceType(item.key)}
                  className={`group relative aspect-[16/10] overflow-hidden rounded-2xl text-left text-white transition-all ${
                    active
                      ? "ring-2 ring-[#6F5BFF] ring-offset-2"
                      : "opacity-95 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#090B24]/90 via-[#090B24]/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="relative flex h-full flex-col justify-end p-5">
                    <p className="text-base font-bold">{item.key}</p>
                    <p className="mt-0.5 text-xs text-white/80">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid items-start gap-10 border-t border-[#ECEAF3] pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-lg font-bold text-[#1A1238]">
                {activeSourceType.heading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#55596B]">
                {activeSourceType.body}
              </p>
              <p className="mt-4 text-xs text-[#6B6F80]">
                <span className="font-semibold text-[#1A1238]">Still ask:</span>{" "}
                {activeSourceType.stillAsk}
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="divide-y divide-[#ECEAF3] text-sm">
                {activeSourceType.fields.map((f) => (
                  <div
                    key={f.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[160px_1fr]"
                  >
                    <dt className="text-[#6B6F80]">{f.label}</dt>
                    <dd className="font-semibold text-[#1A1238]">{f.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4">
                <span className="inline-flex rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                  Illustrative record
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Published is not the same as in force (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                Published is not the same as in force.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
                A notice can come out in March, start in April and be replaced
                in July. Pick the date you are studying to see which edition
                applied.
              </p>
            </div>

            <div className="lg:col-span-6 lg:flex lg:justify-end">
              <div className="relative aspect-[16/9] w-full max-w-lg overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/source-verification/5.png"
                  alt="Notebook, pen, and coffee cup on a wooden table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E6E4F0] bg-white p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-bold text-[#1A1238]">
                  Date you are studying:{" "}
                  <span className="text-[#5B45E0]">{studyDate}, 2026</span>
                </span>
                <div className="inline-flex rounded-xl bg-[#F2F0FA] p-1">
                  {(["Apr 2026", "May 2026", "Jul 2026"] as StudyDateKey[]).map(
                    (d) => {
                      const active = d === studyDate;
                      return (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setStudyDate(d)}
                          className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                            active
                              ? "bg-white text-[#5B45E0] shadow-xs"
                              : "text-[#55596B] hover:text-[#1A1238]"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    },
                  )}
                </div>
              </div>

              <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                Illustrative dates
              </span>
            </div>

            <div className="relative mt-8 space-y-3">
              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-[#1A1238]"
                style={{ left: `${activeStudyDate.cursorPercent}%` }}
                aria-hidden="true"
              />

              <div className="relative h-9 w-full rounded-lg bg-[#F2F0FA]">
                <span className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#1A1238] bg-[#F2B93B]" />
                <div
                  className="flex h-full items-center rounded-lg bg-[#C4BAFF] px-4 text-xs font-bold text-[#1A1238]"
                  style={{ marginLeft: "18%", width: "48%" }}
                >
                  Version 1 in force
                </div>
              </div>

              <div className="relative h-9 w-full rounded-lg bg-[#F2F0FA]">
                <span
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-[#1A1238] bg-[#F2B93B]"
                  style={{ left: "55%" }}
                />
                <div
                  className="flex h-full items-center justify-center rounded-lg bg-[#5B45E0] px-4 text-xs font-bold text-white"
                  style={{ marginLeft: "66%", width: "34%" }}
                >
                  Version 2 in force
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-[#6B6F80]">
              <div className="flex items-center gap-4">
                <span>Mar 2026</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border border-[#1A1238] bg-[#F2B93B]" />
                  Date published
                </span>
              </div>
              <span>Aug 2026</span>
            </div>

            <div className="mt-6 border-t border-[#ECEAF3] pt-5">
              <h3 className="text-base font-bold text-[#1A1238]">
                {activeStudyDate.heading}
              </h3>
              <p className="mt-1 text-sm text-[#55596B]">
                {activeStudyDate.detail}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DATE_DEFINITIONS.map((item) => (
              <div key={item.term}>
                <h3 className="text-sm font-bold text-[#1A1238]">
                  {item.term}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#55596B] sm:text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Keep the old edition. Someone relied on it. (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
              Keep the old edition. Someone relied on it.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-[#55596B] sm:text-base">
              When a document changes, the earlier edition stays in the record,
              so past research still makes sense.
            </p>
          </div>

          <div className="mt-10 grid overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white lg:grid-cols-2">
            <div className="bg-[#F8F7FC] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#1A1238]">
                  Version 1
                </h3>
                <span className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#475569]">
                  Replaced
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6B6F80]">
                In force Apr 1 to Jun 30, 2026
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#1A1238]">
                Firms must send their reserve report within{" "}
                <span className="rounded bg-[#E8E4FF] px-1.5 py-0.5 font-bold text-[#4A34C9]">
                  30 days
                </span>{" "}
                of the end of each{" "}
                <span className="rounded bg-[#E8E4FF] px-1.5 py-0.5 font-bold text-[#4A34C9]">
                  quarter
                </span>
                .
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#1A1238]">
                  Version 2
                </h3>
                <span className="rounded-md bg-[#DCFCE7] px-2.5 py-0.5 text-xs font-semibold text-[#166534]">
                  Current
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6B6F80]">
                In force from Jul 1, 2026
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#1A1238]">
                Firms must send their reserve report within{" "}
                <span className="rounded bg-[#FDF0CF] px-1.5 py-0.5 font-bold text-[#7A5400]">
                  20 days
                </span>{" "}
                of the end of each{" "}
                <span className="rounded bg-[#FDF0CF] px-1.5 py-0.5 font-bold text-[#7A5400]">
                  month
                </span>
                .
              </p>
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center gap-3">
              <h3 className="text-base font-bold text-[#1A1238]">
                Revision log
              </h3>
              <span className="rounded-md bg-[#FDF0CF] px-2.5 py-0.5 text-xs font-semibold text-[#7A5400]">
                Illustrative
              </span>
            </div>

            <div className="mt-4 divide-y divide-[#ECEAF3] border-y border-[#ECEAF3]">
              {REVISION_LOG.map((entry) => (
                <div
                  key={entry.date}
                  className="grid grid-cols-1 items-center gap-3 py-4 sm:grid-cols-[120px_110px_1fr]"
                >
                  <span className="text-xs text-[#6B6F80]">{entry.date}</span>
                  <div>
                    <span
                      className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-semibold ${entry.badgeClass}`}
                    >
                      {entry.badge}
                    </span>
                  </div>
                  <p className="text-sm text-[#1A1238]">{entry.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-[#6B6F80]">
              If a document is withdrawn, that is recorded too. Withdrawn does
              not mean it was false.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Sources can disagree. Show it. (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl xl:text-[42px]">
              Sources can disagree. Show it.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#55596B] sm:text-base">
              Every source below is linked to one claim: &ldquo;The reporting
              deadline was cut to 20 days.&rdquo; Counting votes would prove
              nothing, so we do not keep score.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#ECEAF5] p-1">
              {STANCE_FILTERS.map((filter) => {
                const active = filter === stanceFilter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setStanceFilter(filter)}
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

            <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
              Illustrative sources
            </span>
          </div>

          <div className="mt-6 divide-y divide-[#E2DFF0] border-y border-[#E2DFF0]">
            {filteredStanceSources.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="grid grid-cols-1 items-center gap-3 py-5 md:grid-cols-[260px_150px_1fr] md:gap-6"
              >
                <div>
                  <p className="text-sm font-bold text-[#1A1238]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6F80]">
                    {item.location}
                  </p>
                </div>
                <div>
                  <span
                    className={`inline-flex rounded-md px-2.5 py-1 text-xs font-semibold ${getStanceBadgeClass(
                      item.stance,
                    )}`}
                  >
                    {item.stance}
                  </span>
                </div>
                <p className="text-sm text-[#55596B]">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. No single badge can say "verified" (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <h2 className="max-w-sm text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                No single badge can say &ldquo;verified&rdquo;.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55596B] sm:text-base">
                Each check covers one thing. Here are six checks on Notice 14.
                Choose one to see what was done and what comes next.
              </p>

              <div className="mt-8 space-y-2">
                {(Object.keys(CHECK_DETAILS) as CheckKey[]).map((key) => {
                  const detail = CHECK_DETAILS[key];
                  const active = key === selectedCheck;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedCheck(key)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-colors ${
                        active
                          ? "border border-[#6F5BFF] bg-white shadow-xs"
                          : "border border-transparent hover:bg-[#F8F7FC]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            detail.icon === "check"
                              ? "bg-[#DCFCE7] text-[#166534]"
                              : detail.icon === "minus"
                                ? "bg-[#FDF0CF] text-[#7A5400]"
                                : detail.icon === "scale"
                                  ? "bg-[#E8E4FF] text-[#5B45E0]"
                                  : "bg-[#F2F0FA] text-[#6B6F80]"
                          }`}
                        >
                          {detail.icon === "check" && (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          )}
                          {detail.icon === "minus" && (
                            <Minus className="h-4 w-4" aria-hidden="true" />
                          )}
                          {detail.icon === "scale" && (
                            <Scale className="h-4 w-4" aria-hidden="true" />
                          )}
                          {detail.icon === "help" && (
                            <HelpCircle
                              className="h-4 w-4"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        <span className="text-sm font-bold text-[#1A1238]">
                          {key}
                        </span>
                      </span>
                      <span
                        className={`text-xs font-semibold ${detail.statusClass}`}
                      >
                        {detail.statusText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E6E4F0] bg-white p-6 shadow-sm sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    {activeCheck.badge}
                  </span>
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    Illustrative
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-[#1A1238]">
                  {activeCheck.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#55596B]">
                  {activeCheck.body}
                </p>

                <div className="mt-5 rounded-xl bg-[#F2F0FA] px-4 py-3 text-sm text-[#55596B]">
                  <span className="font-bold text-[#1A1238]">
                    This does not mean:
                  </span>{" "}
                  {activeCheck.callouts}
                </div>

                <dl className="mt-6 divide-y divide-[#ECEAF3] text-sm">
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr]">
                    <dt className="text-[#6B6F80]">Done</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeCheck.done}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr]">
                    <dt className="text-[#6B6F80]">Still open</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeCheck.stillOpen}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[140px_1fr]">
                    <dt className="text-[#6B6F80]">Next step</dt>
                    <dd className="font-semibold text-[#1A1238]">
                      {activeCheck.nextStep}
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="mt-4 text-xs text-[#6B6F80]">
                Three of six checks are complete. That is a list of what is
                done, not a score.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Not every document can be opened (dark photo section bg) */}
      <section className="relative w-full overflow-hidden bg-[#0B1020] text-white antialiased">
        <div className="absolute inset-0">
          <Image
            src="/images/solutions/source-verification/6.png"
            alt="Researchers in a glass-walled meeting room"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090D1A]/90 via-[#090D1A]/70 to-[#090D1A]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="max-w-md text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                Not every document can be opened. You should still know it
                exists.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                Access depends on the publisher&rsquo;s rights. Choose a level
                to see what the same source would show.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(Object.keys(ACCESS_LEVELS) as AccessLevelKey[]).map(
                  (level) => {
                    const active = level === accessLevel;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setAccessLevel(level)}
                        className={`rounded-xl border px-5 py-4 text-left text-sm font-bold transition-colors ${
                          active
                            ? "border-white bg-white text-[#1A1238]"
                            : "border-white/25 bg-[#0C1224]/60 text-white hover:border-white/50"
                        }`}
                      >
                        {level}
                      </button>
                    );
                  },
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white p-6 text-[#1A1238] shadow-xl sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1238]">
                      {accessLevel}
                    </h3>
                    <p className="text-xs text-[#6B6F80]">
                      {activeAccess.subtitle}
                    </p>
                  </div>
                  <span className="rounded-md bg-[#FDF0CF] px-3 py-1 text-xs font-semibold text-[#7A5400]">
                    Illustrative
                  </span>
                </div>

                <dl className="mt-6 divide-y divide-[#ECEAF3] border-t border-[#ECEAF3] text-sm">
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#6B6F80]">Title</dt>
                    <dd className="font-semibold text-[#166534]">
                      {activeAccess.title}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#6B6F80]">Publisher</dt>
                    <dd className="font-semibold text-[#166534]">
                      {activeAccess.publisher}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#6B6F80]">Date</dt>
                    <dd className="font-semibold text-[#166534]">
                      {activeAccess.date}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#6B6F80]">Text</dt>
                    <dd className="font-semibold text-[#166534]">
                      {activeAccess.text}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="text-[#6B6F80]">Download</dt>
                    <dd className="font-semibold text-[#166534]">
                      {activeAccess.download}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-xs leading-relaxed text-[#55596B] sm:text-sm">
                  <span className="font-bold text-[#1A1238]">
                    What you can do:
                  </span>{" "}
                  {activeAccess.whatYouCanDo}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Know what you cannot see (white section bg) */}
      <section className="w-full bg-white text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="overflow-hidden rounded-2xl border border-[#E6E4F0] bg-white shadow-sm">
            <div className="relative min-h-[220px] w-full overflow-hidden bg-[#1D2432] text-white">
              <Image
                src="/images/solutions/source-verification/7.png"
                alt="Analyst working at a desk with dual displays"
                fill
                sizes="100vw"
                className="object-cover object-center opacity-55"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#0F1522]/85 via-[#0F1522]/60 to-transparent"
                aria-hidden="true"
              />
              <div className="relative flex min-h-[220px] flex-col justify-center p-6 sm:p-10">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  Know what you cannot see.
                </h2>
                <p className="mt-2 max-w-xl text-sm text-white/85 sm:text-base">
                  A gap in the sources is part of the answer. We mark it instead
                  of leaving it out.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto px-6 py-4 sm:px-8">
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#ECEAF3] text-xs font-semibold text-[#55596B]">
                    <th className="py-4 pr-4">Market</th>
                    <th className="py-4 px-4">Rules and notices</th>
                    <th className="py-4 px-4">Official statistics</th>
                    <th className="py-4 px-4">Company filings</th>
                    <th className="py-4 pl-4">Known gap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECEAF3]">
                  {COVERAGE_GAP_ROWS.map((row) => (
                    <tr key={row.market}>
                      <td className="py-4 pr-4 font-bold text-[#1A1238]">
                        {row.market}
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-semibold ${getCoverageBadgeClass(
                            row.rules,
                          )}`}
                        >
                          {row.rules}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-semibold ${getCoverageBadgeClass(
                            row.stats,
                          )}`}
                        >
                          {row.stats}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-semibold ${getCoverageBadgeClass(
                            row.filings,
                          )}`}
                        >
                          {row.filings}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-sm text-[#55596B]">
                        {row.gap}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-[#6B6F80] sm:text-sm">
            <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1 text-xs font-semibold text-[#7A5400]">
              Illustrative table
            </span>
            <span>
              Talvrin&rsquo;s actual coverage has not been confirmed. Unknown
              stays unknown until someone checks.
            </span>
          </div>
        </div>
      </section>

      {/* 10. Keep the source apart from what people say about it (soft lavender section bg) */}
      <section className="w-full bg-[#F8F7FC] text-[#1A1238] antialiased">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl xl:text-[42px]">
                Keep the source apart from what people say about it.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#55596B] sm:text-base">
                Four kinds of text can sit on one page. Only the first is
                evidence, so each carries its own label.
              </p>

              <div className="relative mt-7 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/solutions/source-verification/8.png"
                  alt="Researcher reviewing evidence notes at a dark desk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-4">
                {TEXT_KINDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E6E4F0] bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:px-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F0FA] text-[#5B45E0]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="text-sm font-bold text-[#1A1238] sm:text-base">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#55596B] sm:text-sm">
                            {item.quote}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 self-start rounded-md px-2.5 py-1 text-xs font-semibold sm:self-center ${item.badgeClass}`}
                      >
                        {item.badge}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#6B6F80]">
                An AI summary can point you to a source. It cannot be one. If a
                sentence has no source behind it, it is left out or marked
                unverified.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
