import type { Metadata } from "next";
import {
  HeroSection,
  ProblemsSection,
  PrinciplesSection,
  ResearchModelSection,
  GoodQuestionSection,
  SourceVerificationSection,
  CompareEdgesSection,
  RelationshipsSection,
  InterpretationSection,
  ResearchViewSection,
  ReassessmentSection,
  AiRoleSection,
  GovernedScopeSection,
  WalkthroughSection,
  FaqSection,
  ClosingCtaSection,
} from "@/components/our-approach";

export const metadata: Metadata = {
  title: "Our Approach | Talvrin",
  description:
    "Talvrin’s approach connects questions to inspectable sources, contextual interpretation and ongoing reassessment.",
};

export default function OurApproachPage() {
  return (
    <div className="flex flex-col bg-white">
      <div className="flex flex-col gap-[72px] lg:gap-[96px]">
        <HeroSection />
        <ProblemsSection />
        <PrinciplesSection />
      </div>

      <div className="flex flex-col gap-[72px] lg:gap-[96px]">
        <ResearchModelSection />
        <GoodQuestionSection />
        <SourceVerificationSection />
      </div>

      <div className="flex flex-col">
        <CompareEdgesSection />
        <RelationshipsSection />
        <InterpretationSection />
      </div>

      <div className="flex flex-col">
        <ResearchViewSection />
        <ReassessmentSection />
        <AiRoleSection />
        <GovernedScopeSection />
        <WalkthroughSection />
      </div>

      <div className="flex flex-col gap-[21px]">
        <FaqSection />
        <ClosingCtaSection />
      </div>
    </div>
  );
}
