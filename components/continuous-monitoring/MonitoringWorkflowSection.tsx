import Image from "next/image";

const WORKFLOW_STEPS = [
  {
    step: "1. Link the evidence",
    owner: "You",
    description: "Tie each source to the claim it supports.",
    accent: "you",
  },
  {
    step: "2. Observe",
    owner: "Software",
    description: "Check the sources that are in scope.",
    accent: "software",
  },
  {
    step: "3. Detect",
    owner: "Software",
    description: "Find a new or different edition.",
    accent: "software",
  },
  {
    step: "4. Classify",
    owner: "Software",
    description: "Label it as new, updated, withdrawn or unavailable.",
    accent: "software",
  },
  {
    step: "5. Inspect",
    owner: "You",
    description: "Open the source and read what changed.",
    accent: "you",
  },
  {
    step: "6. Reassess",
    owner: "You",
    description: "Decide whether your view still holds.",
    accent: "you",
  },
  {
    step: "7. Keep the record",
    owner: "You",
    description: "Note your decision, or start a new question.",
    accent: "you",
  },
];

export default function MonitoringWorkflowSection() {
  return (
    <section
      id="monitoring-workflow"
      className="relative w-full overflow-hidden bg-[#120D1D] text-white antialiased"
    >
      {/* Background image with dark overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/solutions/continuous-monitoring/3.png"
          alt="Laptop and mouse on a dark desk"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#120D1D]/75 via-[#120D1D]/65 to-[#120D1D]/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        {/* Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
            Software can notice. You decide.
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-white/75">
            Seven steps take a change from its source to your judgment. Not
            every change in the world will be detected.
          </p>
        </div>

        {/* Steps grid */}
        <ol className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-y-12">
          {WORKFLOW_STEPS.map((item) => {
            const isYou = item.accent === "you";

            return (
              <li
                key={item.step}
                className={`border-t-2 pt-5 ${
                  isYou ? "border-[#F2B93B]" : "border-[#9B8CFF]"
                }`}
              >
                <p
                  className={`text-xs font-semibold ${
                    isYou ? "text-[#F2B93B]" : "text-[#9B8CFF]"
                  }`}
                >
                  {item.owner}
                </p>
                <h3 className="mt-2.5 text-lg font-bold tracking-tight text-white">
                  {item.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {item.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
