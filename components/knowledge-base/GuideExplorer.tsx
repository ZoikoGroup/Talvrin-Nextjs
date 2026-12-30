"use client";

import { useState } from "react";
import BrowseSection from "./BrowseSection";
import HeroSection from "./HeroSection";
import TopicsSection from "./TopicsSection";
import type { GuideType, Topic } from "./data";

/**
 * The hero search and the topic tiles both filter the guide list further
 * down, so the three sections share their state here.
 */
export default function GuideExplorer() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<GuideType | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);

  const applyFilters = (nextQuery: string, nextTopic: Topic | null) => {
    setQuery(nextQuery);
    setType(null);
    setTopic(nextTopic);
  };

  return (
    <>
      <HeroSection
        onSearch={(value) => {
          applyFilters(value, null);
          document.getElementById("guides")?.scrollIntoView();
        }}
      />
      <TopicsSection onPick={(value) => applyFilters("", value)} />
      <BrowseSection
        query={query}
        type={type}
        topic={topic}
        onQueryChange={setQuery}
        onTypeChange={setType}
        onTopicChange={setTopic}
        onClear={() => applyFilters("", null)}
      />
    </>
  );
}
