import {
  CrossMarketResearchHero,
  CrossMarketResearchSections,
  CrossMarketHours,
  CrossMarketResearchClosingSections,
} from "@/components/cross-market-research";

export default function CrossMarketResearchPage() {
  return (
    <main>
      <CrossMarketResearchHero />
      <CrossMarketResearchSections />
      <CrossMarketHours />
      <CrossMarketResearchClosingSections />
    </main>
  );
}
