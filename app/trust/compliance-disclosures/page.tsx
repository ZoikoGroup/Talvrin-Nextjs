import type { Metadata } from "next";
import {
  HeroSection,
  QuestionsSection,
  EntityRegulatorySection,
  ResearchBoundarySection,
  StaleMarketSection,
  DataRightsSection,
  AiDisclosuresSection,
  ConflictsSection,
  JurisdictionsSection,
  PrivacySecuritySection,
  LegalDocumentsSection,
  StatementHistorySection,
  InquiriesSection,
  FaqSection,
  WhereNextSection,
  EndCtaSection,
} from "@/components/compliance-disclosures";

export const metadata: Metadata = {
  title: "Compliance Disclosures | Talvrin Trust",
  description:
    "Find approved statements about research boundaries, market information, AI assistance and governance, with links to governing notices.",
};

export default function ComplianceDisclosuresPage() {
  return (
    <>
      <HeroSection />
      <QuestionsSection />
      <EntityRegulatorySection />
      <ResearchBoundarySection />
      <StaleMarketSection />
      <DataRightsSection />
      <AiDisclosuresSection />
      <ConflictsSection />
      <JurisdictionsSection />
      <PrivacySecuritySection />
      <LegalDocumentsSection />
      <StatementHistorySection />
      <InquiriesSection />
      <FaqSection />
      <WhereNextSection />
      <EndCtaSection />
    </>
  );
}
