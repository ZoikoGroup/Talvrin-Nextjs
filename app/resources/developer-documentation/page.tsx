import type { Metadata } from "next";
import {
  HeroSection,
  StatusSection,
  PathsSection,
  ConceptsSection,
  RecordSection,
  DatesSection,
  PlaygroundSection,
  RequestFlowSection,
  AccessSection,
  ErrorsSection,
  LimitsSection,
  DataRightsSection,
  VersioningSection,
  HelpSection,
  FaqSection,
} from "@/components/developer-documentation";

export const metadata: Metadata = {
  title: "Developer Documentation | Talvrin",
  description:
    "Learn how Talvrin thinks about sources, versions, dates and rights, so your own tools can treat evidence with the same care.",
};

export default function DeveloperDocumentationPage() {
  return (
    <div className="flex flex-col bg-white">
      <div className="flex flex-col gap-[72px] lg:gap-[96px]">
        <HeroSection />
        <StatusSection />
        <PathsSection />
      </div>

      <div className="flex flex-col gap-[72px] lg:gap-[96px]">
        <ConceptsSection />
        <RecordSection />
        <DatesSection />
      </div>

      <div className="flex flex-col">
        <PlaygroundSection />
        <RequestFlowSection />
        <AccessSection />
      </div>

      <div className="flex flex-col">
        <ErrorsSection />
        <LimitsSection />
        <DataRightsSection />
      </div>

      <div className="flex flex-col">
        <VersioningSection />
        <HelpSection />
      </div>

      <FaqSection />
    </div>
  );
}
