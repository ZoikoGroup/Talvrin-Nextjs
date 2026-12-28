import Reveal from "../ui/Reveal";

const features = [
  {
    label: "SOURCE-LINKED",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6F5BFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    label: "TIME-AWARE",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6F5BFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    label: "JURISDICTION-AWARE",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6F5BFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
        <path d="M8.5 2h7" />
        <path d="M7 16h10" />
      </svg>
    ),
  },
  {
    label: "CONTINUOUSLY MONITORED",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6F5BFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    label: "AI-ASSISTED, HUMAN-DECIDED",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#6F5BFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="M4.93 4.93l1.41 1.41" />
        <path d="M17.66 17.66l1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="M4.93 19.07l1.41-1.41" />
        <path d="M17.66 6.34l1.41-1.41" />
      </svg>
    ),
  },
];

function MarqueeTrack() {
  return (
    <div
      className="flex shrink-0 items-center gap-x-8 pr-8 sm:gap-x-10 sm:pr-10"
      aria-hidden="true"
    >
      {features.map((feature) => (
        <div key={feature.label} className="flex items-center p-4 border-l-2 border-l-[#C9C8D6] gap-x-2.5">
          {feature.icon}
          <span className="whitespace-nowrap text-xs font-bold tracking-[1.2px] text-ink/80 sm:text-sm">
            {feature.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function TrustBarSection() {
  return (
    <section className="relative overflow-hidden border-y border-ink/5 bg-white py-12 sm:py-10">
      <Reveal>
        <div className="sr-only">
          {features.map((f) => f.label).join(" · ")}
        </div>
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </Reveal>
    </section>
  );
}
