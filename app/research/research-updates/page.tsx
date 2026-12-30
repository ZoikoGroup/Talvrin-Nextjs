import type { Metadata } from "next";
import {
  ArticleSection,
  EmptyStatesSection,
  FaqSection,
  HeroSection,
  LabelsSection,
  LatestSection,
  LifecycleSection,
  ProvenanceSection,
  RecordsExplorer,
  RetiredSection,
  ReturnSection,
  WhatChangedSection,
} from "@/components/research-updates";

export const metadata: Metadata = {
  title: "Research Updates | Talvrin",
  description:
    "Discover new research, substantive updates and corrections with the original publication, source context and date in view.",
};

export default function ResearchUpdatesPage() {
  return (
    <>
      <HeroSection />
      <LatestSection />
      <LabelsSection />
      <RecordsExplorer />
      <ArticleSection />
      <WhatChangedSection />
      <ProvenanceSection />
      <RetiredSection />
      <EmptyStatesSection />
      <ReturnSection />
      <LifecycleSection />
      <FaqSection />
    </>
  );
}
