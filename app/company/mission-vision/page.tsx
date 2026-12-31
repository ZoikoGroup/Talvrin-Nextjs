import type { Metadata } from "next";
import {
  HeroSection,
  DriftSection,
  MissionSection,
  VisionSection,
  TimeFramesSection,
  PrinciplesSection,
  WorkflowSection,
  AudienceSection,
  ProductConnectionSection,
  GlobalScopeSection,
  TrustSection,
  BelongsSection,
  AccountabilitySection,
  FaqSection,
  ClosingCtaSection,
} from "@/components/mission-vision";

export const metadata: Metadata = {
  title: "Mission & Vision | Talvrin",
  description:
    "Talvrin is being built to help people investigate public markets with inspectable sources, relevant context and ongoing reassessment.",
};

export default function MissionVisionPage() {
  return (
    <div className="flex flex-col bg-white">
      <div className="flex flex-col">
        <HeroSection />
        <DriftSection />
        <MissionSection />
        <VisionSection />
      </div>

      <div className="flex flex-col">
        <TimeFramesSection />
        <PrinciplesSection />
        <WorkflowSection />
      </div>

      <div className="flex flex-col">
        <AudienceSection />
        <ProductConnectionSection />
        <GlobalScopeSection />
      </div>

      <div className="flex flex-col gap-[72px] lg:gap-[96px]">
        <TrustSection />
        <BelongsSection />
        <AccountabilitySection />
      </div>

      <div className="flex flex-col gap-[19px]">
        <FaqSection />
        <ClosingCtaSection />
      </div>
    </div>
  );
}
