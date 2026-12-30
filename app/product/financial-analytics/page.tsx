import type { Metadata } from "next";
import {
  HeroSection,
  TrustStripSection,
  RolesSection,
  CoverageSection,
  WorkflowSection,
  MetricWorkbenchSection,
  EvidenceRecordSection,
  PeriodsCurrencySection,
  CompareSection,
  BoundariesSection,
  MonitoringSection,
  ShareViewSection,
  QualityLimitsSection,
  AccessSection,
  FaqSection,
  RelatedSection,
  FinalCtaSection,
} from "@/components/financial-analytics";

export const metadata: Metadata = {
  title: "Financial Analytics | Talvrin",
  description:
    "Explore financial measures in context, inspect the supporting sources, and understand what changed before forming a research view.",
};

export default function FinancialAnalyticsPage() {
  return (
    <>
      <HeroSection />
      <TrustStripSection />
      <RolesSection />
      <CoverageSection />
      <WorkflowSection />
      <MetricWorkbenchSection />
      <EvidenceRecordSection />
      <PeriodsCurrencySection />
      <CompareSection />
      <BoundariesSection />
      <MonitoringSection />
      <ShareViewSection />
      <QualityLimitsSection />
      <AccessSection />
      <FaqSection />
      <RelatedSection />
      <FinalCtaSection />
    </>
  );
}
