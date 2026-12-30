import type { Metadata } from "next";
import {
  HeroSection,
  EntityIdentitySection,
  PrinciplesSection,
  AccountabilitySection,
  DecisionAuthoritySection,
  SourceSeparationSection,
  AiGovernanceSection,
  DataQuestionsSection,
  RiskOversightSection,
  ComplianceStatementSection,
  ClaimLifecycleSection,
  ConcernRoutingSection,
  ResourcesDirectorySection,
  FaqSection,
} from "@/components/governance";

export const metadata: Metadata = {
  title: "Governance | Talvrin",
  description:
    "Our approach to governance connects organizational responsibility, evidence, review and public transparency.",
};

export default function GovernancePage() {
  return (
    <>
      <HeroSection />
      <EntityIdentitySection />
      <PrinciplesSection />
      <AccountabilitySection />
      <DecisionAuthoritySection />
      <SourceSeparationSection />
      <AiGovernanceSection />
      <DataQuestionsSection />
      <RiskOversightSection />
      <ComplianceStatementSection />
      <ClaimLifecycleSection />
      <ConcernRoutingSection />
      <ResourcesDirectorySection />
      <FaqSection />
    </>
  );
}
