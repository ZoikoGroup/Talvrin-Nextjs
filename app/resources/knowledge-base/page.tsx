import type { Metadata } from "next";
import {
  AvailabilitySection,
  FaqSection,
  FeedbackSection,
  GuideExplorer,
  HistorySection,
  SampleGuideSection,
  SupportSection,
  TermsSection,
  TrailSection,
  TroubleshootingSection,
} from "@/components/knowledge-base";

export const metadata: Metadata = {
  title: "Knowledge Base | Talvrin",
  description:
    "Explore approved guides, evidence concepts and troubleshooting for the source-linked research workflow.",
};

export default function KnowledgeBasePage() {
  return (
    <>
      <GuideExplorer />
      <TrailSection />
      <SampleGuideSection />
      <TermsSection />
      <TroubleshootingSection />
      <AvailabilitySection />
      <HistorySection />
      <FeedbackSection />
      <SupportSection />
      <FaqSection />
    </>
  );
}
