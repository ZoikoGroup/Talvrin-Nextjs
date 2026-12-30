export const IMAGE_DIR = "/images/resources/knowledge-base";

export const guideTypes = [
  "Task guide",
  "Concept",
  "Reference",
  "Troubleshooting",
] as const;

export type GuideType = (typeof guideTypes)[number];

export const topics = [
  {
    name: "Start research",
    title: "Start research",
    body: "Turn a vague worry into a question you can answer",
    image: "topic-start-research",
  },
  {
    name: "Evidence",
    title: "Find and inspect evidence",
    body: "Open a source and see where it came from",
    image: "topic-inspect-evidence",
  },
  {
    name: "Source context",
    title: "Understand source context",
    body: "Dates, versions and coverage",
    image: "topic-source-context",
  },
  {
    name: "Research views",
    title: "Build and revisit a view",
    body: "Keep your reasoning with your sources",
    image: "topic-build-view",
  },
  {
    name: "Changes",
    title: "Monitor changes",
    body: "Know when something has moved",
    image: "topic-monitor-changes",
  },
  {
    name: "Problems",
    title: "Resolve a problem",
    body: "Start from the symptom",
    image: "topic-resolve-problem",
  },
  {
    name: "Workspace and access",
    title: "Workspace and access",
    body: "Not yet confirmed",
    image: "topic-workspace-access",
  },
] as const;

export type Topic = (typeof topics)[number]["name"];

export const guides: {
  title: string;
  summary: string;
  type: GuideType;
  topic: Topic;
  reviewed: string;
  image: string;
}[] = [
  {
    title: "Frame a research question",
    summary: "Write one question that evidence could answer.",
    type: "Task guide",
    topic: "Start research",
    reviewed: "Jun 2, 2026",
    image: "guide-research-question",
  },
  {
    title: "Find a source and open it",
    summary: "Go from a claim to the document behind it.",
    type: "Task guide",
    topic: "Evidence",
    reviewed: "Jun 2, 2026",
    image: "guide-find-source",
  },
  {
    title: "Inspect evidence context",
    summary: "Check publisher, date, version and coverage.",
    type: "Task guide",
    topic: "Evidence",
    reviewed: "Jun 9, 2026",
    image: "guide-evidence-context",
  },
  {
    title: "Published, checked, saved: three dates",
    summary: "Why one document can carry several dates.",
    type: "Concept",
    topic: "Source context",
    reviewed: "Jun 9, 2026",
    image: "guide-three-dates",
  },
  {
    title: "Keep a view you can return to",
    summary: "Write down what you think, and what would change your mind.",
    type: "Task guide",
    topic: "Research views",
    reviewed: "May 20, 2026",
    image: "guide-keep-view",
  },
  {
    title: "Read a change notice",
    summary: "What each label means, from “new” to “superseded”.",
    type: "Reference",
    topic: "Changes",
    reviewed: "May 20, 2026",
    image: "guide-change-notice",
  },
  {
    title: "When a source will not open",
    summary: "Tell a broken link from a withdrawn document.",
    type: "Troubleshooting",
    topic: "Problems",
    reviewed: "Jun 16, 2026",
    image: "guide-source-not-opening",
  },
  {
    title: "When saved work looks out of date",
    summary: "Find out if it changed, or was just not checked.",
    type: "Troubleshooting",
    topic: "Problems",
    reviewed: "Jun 16, 2026",
    image: "guide-out-of-date",
  },
];
