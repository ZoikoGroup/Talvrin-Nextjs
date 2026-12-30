import type { Metadata } from "next";
import {
  CalendarSection,
  ChangesSection,
  CompareSection,
  CoverageSection,
  DecisionsSection,
  DocumentsSection,
  FaqSection,
  HeroSection,
  HistorySection,
  InstitutionsSection,
  PathsSection,
  ProfileSection,
  SummarySection,
  ToolsSection,
} from "@/components/central-bank-research";

export const metadata: Metadata = {
  title: "Central Bank Research | Talvrin",
  description:
    "Explore official policy events, decisions and communications with their timing, instruments, jurisdictions and evidence context visible.",
};

export default function CentralBankResearchPage() {
  return (
    <>
      <HeroSection />
      <PathsSection />
      <InstitutionsSection />
      <ProfileSection />
      <CalendarSection />
      <DecisionsSection />
      <DocumentsSection />
      <ToolsSection />
      <HistorySection />
      <CompareSection />
      <ChangesSection />
      <CoverageSection />
      <SummarySection />
      <FaqSection />
    </>
  );
}
