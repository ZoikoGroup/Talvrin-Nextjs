import type { Metadata } from "next";
import {
  AnchorNavSection,
  AssetKindsSection,
  ConversionSection,
  EventsSection,
  FaqSection,
  HeroSection,
  HistorySection,
  IdentitySection,
  MarketStructureSection,
  MethodologySection,
  RelatedCtaSection,
  ResearchLibrarySection,
  RiskSection,
  SourcesSection,
  UpdatesSection,
} from "@/components/digital-assets";

export const metadata: Metadata = {
  title: "Digital Assets | Talvrin",
  description:
    "Explore approved digital-asset research, market observations and source-linked context with clear timestamps, methodology and limitations.",
};

export default function DigitalAssetsPage() {
  return (
    <>
      <HeroSection />
      <AnchorNavSection />
      <AssetKindsSection />
      <ResearchLibrarySection />
      <IdentitySection />
      <MarketStructureSection />
      <HistorySection />
      <EventsSection />
      <ConversionSection />
      <SourcesSection />
      <MethodologySection />
      <RiskSection />
      <UpdatesSection />
      <FaqSection />
      <RelatedCtaSection />
    </>
  );
}
