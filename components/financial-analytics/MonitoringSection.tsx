"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const timelineEvents = [
  {
    chip: "Revised data",
    chipClass: "bg-[#fff0d2] text-[#7a4b00]",
    ringClass: "border-[#c88a1e]",
    date: "Mar 12, 2026",
    headline: "FY2025 revenue was restated",
    detail: "412.0 → 418.5 USD millions (+6.5)",
    meta: "Previous: Preliminary Results. New: Annual Report FY2025.",
    why: "it changes your saved margin calculation.",
  },
  {
    chip: "New source",
    chipClass: "bg-[#e7e2ff] text-[#3f2cbf]",
    ringClass: "border-[#5a43ea]",
    date: "Mar 12, 2026",
    headline: "Audited annual report published",
    detail: "Replaces an unaudited release",
    meta: "New: Annual Report FY2025, primary filing.",
    why: "the authority of the evidence has improved.",
  },
  {
    chip: "No change",
    chipClass:
      "bg-white text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]",
    ringClass: "border-[#97a1b5]",
    date: "Mar 1, 2026",
    headline: "Scheduled check completed",
    detail: "All 4 linked sources match their saved versions",
    meta: "Checked against saved versions.",
    why: "your view still rests on current evidence.",
  },
];

const topicOptions = [
  { id: "revised", label: "Revised values" },
  { id: "new-sources", label: "New or replaced sources" },
  { id: "coverage", label: "Coverage changes" },
] as const;

const cadenceOptions = [
  { id: "immediate", label: "As changes are found" },
  { id: "daily", label: "Daily summary" },
  { id: "weekly", label: "Weekly summary" },
] as const;

export default function MonitoringSection() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "revised",
    "new-sources",
  ]);
  const [cadence, setCadence] = useState<string>("daily");
  const [agreed, setAgreed] = useState(false);
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);

  function toggleTopic(id: string) {
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!agreed) {
      setPreviewMessage(
        "Confirm notification agreement above to preview this illustrative monitor."
      );
      return;
    }
    const topicLabels = topicOptions
      .filter((t) => selectedTopics.includes(t.id))
      .map((t) => t.label.toLowerCase());
    const cadenceLabel =
      cadenceOptions.find((c) => c.id === cadence)?.label ?? "Daily summary";
    setPreviewMessage(
      topicLabels.length > 0
        ? `Preview ready: ${cadenceLabel} for ${topicLabels.join(", ")} (illustrative only).`
        : "Select at least one change type to preview notifications."
    );
  }

  return (
    <section
      id="monitoring"
      className="relative overflow-hidden bg-[#0a1030] py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[430px] lg:left-[36%]"
      >
        <Image
          src="/images/product/financial-analytics/monitoring-backdrop.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 16, 48, 0.1) 0%, rgba(10, 16, 48, 0.15) 19.499%, rgb(10, 16, 48) 39.927%), linear-gradient(90deg, rgb(10, 16, 48) 36%, rgba(10, 16, 48, 0.55) 58%, rgba(10, 16, 48, 0.12) 85%)",
        }}
      />

      <Container className="relative">
        <Reveal className="flex flex-col items-start gap-[18px]">
          <h2 className="max-w-[600px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            Your research should notice when the evidence changes.
          </h2>
          <p className="max-w-[540px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            See the old value, the new value, both sources and the reason it
            matters. New evidence is kept separate from revised data.
          </p>
        </Reveal>

        <div className="mt-[46px] grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Left Timeline Card */}
          <Reveal className="rounded-[16px] bg-white px-[30px] pb-[42px] pt-[26px]">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                What changed
              </h3>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative example
              </span>
            </div>

            <ol className="mt-[8px] flex flex-col">
              {timelineEvents.map((ev, index) => {
                const isLast = index === timelineEvents.length - 1;
                return (
                  <li key={ev.headline} className="flex items-stretch gap-[16px]">
                    <div className="relative flex w-[22px] shrink-0 justify-center">
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-[-22px] left-1/2 top-[28px] w-[2px] -translate-x-1/2 bg-[#d9d5ef]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={clsx(
                          "relative z-10 mt-[22px] size-[18px] rounded-full border-4 bg-white",
                          ev.ringClass
                        )}
                      />
                    </div>

                    <div
                      className={clsx(
                        "flex flex-1 flex-col gap-[4px] py-[16px]",
                        index > 0 && "border-t border-[#e8e7f1]"
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[6px]">
                        <span
                          className={clsx(
                            "inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4]",
                            ev.chipClass
                          )}
                        >
                          {ev.chip}
                        </span>
                        <span className="text-[14.5px] leading-[1.5] text-[#56637a]">
                          {ev.date}
                        </span>
                      </div>
                      <p className="pt-[4px] text-[18px] font-semibold leading-[1.55] text-[#171334]">
                        {ev.headline}
                      </p>
                      <p className="text-[16px] leading-[24.8px] text-[#171334]">
                        {ev.detail}
                      </p>
                      <p className="text-[14.5px] leading-[1.5] text-[#56637a]">
                        {ev.meta}
                      </p>
                      <p className="text-[14.5px] leading-[1.5] text-[#171334]">
                        <strong className="font-bold">Why it matters:</strong>{" "}
                        {ev.why}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          {/* Right Monitor Setup Card */}
          <Reveal delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col rounded-[16px] bg-white px-[30px] pb-[28px] pt-[26px]"
            >
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                Set up a monitor
              </h3>
              <p className="pt-[4px] text-[16px] leading-[24.8px] text-[#56637a]">
                Revenue, Example Issuer A
              </p>

              <fieldset className="mt-[20px]">
                <legend className="pb-[4px] text-[16px] font-semibold leading-[1.55] text-[#171334]">
                  Tell me about
                </legend>
                <div className="flex flex-col">
                  {topicOptions.map((opt) => {
                    const checked = selectedTopics.includes(opt.id);
                    return (
                      <label
                        key={opt.id}
                        className="flex min-h-[44px] cursor-pointer items-center gap-[11px]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTopic(opt.id)}
                          className="size-[20px] cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#5a43ea]"
                        />
                        <span className="text-[16px] leading-[24.8px] text-[#171334]">
                          {opt.label}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="mt-[14px]">
                <legend className="pb-[4px] text-[16px] font-semibold leading-[1.55] text-[#171334]">
                  How often
                </legend>
                <div className="flex flex-col">
                  {cadenceOptions.map((opt) => (
                    <label
                      key={opt.id}
                      className="flex min-h-[44px] cursor-pointer items-center gap-[11px]"
                    >
                      <input
                        type="radio"
                        name="monitor-frequency"
                        value={opt.id}
                        checked={cadence === opt.id}
                        onChange={() => setCadence(opt.id)}
                        className="size-[20px] cursor-pointer accent-[#5a43ea]"
                      />
                      <span className="text-[16px] leading-[24.8px] text-[#171334]">
                        {opt.label}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="pb-[18px] pt-[14px]">
                <label className="flex min-h-[44px] cursor-pointer items-start gap-[11px] rounded-[10px] bg-[#f3f1ff] px-[14px] py-[12px]">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-[2px] size-[20px] shrink-0 cursor-pointer rounded-[2.5px] border border-[#767676] accent-[#5a43ea]"
                  />
                  <span className="text-[16px] leading-[24.8px] text-[#171334]">
                    I agree to receive notifications about this monitor.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-[8px] bg-[#6f5bff] px-[24px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
              >
                Preview this monitor
              </button>

              <div className="min-h-[56px] pt-[12px]">
                {previewMessage && (
                  <p
                    role="status"
                    className="text-[14.5px] leading-[1.5] text-[#46566d]"
                  >
                    {previewMessage}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
