import type { Metadata } from "next";
import {
  CoverageSection,
  DirectionSection,
  EvidenceSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  HistorySection,
  LimitsSection,
  PairsSection,
  PolicySection,
  QuestionsSection,
  RelatedSection,
  ResearchViewSection,
  TimestampSection,
  TrustStripSection,
} from "@/components/currencies-fx";

export const metadata: Metadata = {
  title: "Currencies & FX | Talvrin",
  description:
    "Explore currency-market questions through source-linked observations, publication context and change history where coverage is released.",
};

export default function CurrenciesFxPage() {
  return (
    <>
      <HeroSection />
      <TrustStripSection />
      <CoverageSection />
      <QuestionsSection />
      <PairsSection />
      <HistorySection />
      <PolicySection />
      <DirectionSection />
      <EvidenceSection />
      <TimestampSection />
      <ResearchViewSection />
      <LimitsSection />
      <FaqSection />
      <RelatedSection />
      <FinalCtaSection />
    </>
  );
}
