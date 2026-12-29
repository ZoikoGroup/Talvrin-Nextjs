import type { Metadata } from "next";
import {
  HeroSection,
  JobsAndRolesSection,
  WorkflowStepsSection,
  SourceTypesSection,
  TopicsSection,
  EvidenceRecordSection,
  UncertaintySection,
  CompareMarketsSection,
  MonitoringSection,
  ResourcesGuidesSection,
  DisclosuresSection,
  FaqSection,
  EndCtaSection,
} from "@/components/independent-researcher";

export const metadata: Metadata = {
  title: "Independent Researchers | Talvrin",
  description:
    "Explore a structured approach to finding, evaluating and comparing market research, with transparent sources, dates and limitations.",
};

export default function IndependentResearcherPage() {
  return (
    <>
      <HeroSection />
      <JobsAndRolesSection />
      <WorkflowStepsSection />
      <SourceTypesSection />
      <TopicsSection />
      <EvidenceRecordSection />
      <UncertaintySection />
      <CompareMarketsSection />
      <MonitoringSection />
      <ResourcesGuidesSection />
      <DisclosuresSection />
      <FaqSection />
      <EndCtaSection />
    </>
  );
}
