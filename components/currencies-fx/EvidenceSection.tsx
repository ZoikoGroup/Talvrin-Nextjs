"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface SourceRecord {
  id: "public" | "licensed";
  tabLabel: string;
  rate: string;
  rateDescription: string;
  fields: { label: string; value: string }[];
  chip: string;
}

const records: SourceRecord[] = [
  {
    id: "public",
    tabLabel: "Public source",
    rate: "1.2495",
    rateDescription: "U.S. dollars per 1 euro, daily fixing",
    fields: [
      { label: "Publisher", value: "Example Central Bank A" },
      { label: "Document", value: "Daily reference rates, Jun 12, 2026" },
      { label: "Authority", value: "Primary, official publication" },
      { label: "Observed", value: "Jun 12, 2026, 12:15 UTC" },
      { label: "Published", value: "Jun 12, 2026, 14:00 UTC" },
      { label: "Retrieved", value: "Jun 12, 2026, 14:05 UTC" },
      { label: "Version", value: "1, not superseded" },
      { label: "Permitted use", value: "Public display with citation" },
      { label: "Export", value: "Allowed with source and date" },
    ],
    chip: "Synthetic record for illustration",
  },
  {
    id: "licensed",
    tabLabel: "Licensed source",
    rate: "1.2492",
    rateDescription: "U.S. dollars per 1 euro, benchmark mid",
    fields: [
      { label: "Publisher", value: "Example Benchmark Administrator B" },
      { label: "Document", value: "Benchmark Fixing Schedule, Jun 12, 2026" },
      { label: "Authority", value: "Regulated benchmark methodology" },
      { label: "Observed", value: "Jun 12, 2026, 15:00 UTC" },
      { label: "Published", value: "Jun 12, 2026, 15:15 UTC" },
      { label: "Retrieved", value: "Jun 12, 2026, 15:16 UTC" },
      { label: "Version", value: "1, active benchmark" },
      { label: "Permitted use", value: "Workspace display with valid license" },
      { label: "Export", value: "Restricted — attribution & seat license" },
    ],
    chip: "Synthetic record for illustration",
  },
];

export default function EvidenceSection() {
  const [sourceType, setSourceType] = useState<"public" | "licensed">("public");
  const record = records.find((r) => r.id === sourceType) ?? records[0];

  return (
    <section id="evidence" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[52px]">
          <Reveal className="rounded-[16px] border border-[#e1e0ec] bg-white px-[30px] py-[26px] shadow-[0px_24px_30px_rgba(23,19,52,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                Source record
              </h3>

              <div
                role="tablist"
                aria-label="Type of source"
                className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
              >
                {records.map((item) => {
                  const isActive = item.id === sourceType;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSourceType(item.id)}
                      className={`min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-all ${
                        isActive
                          ? "bg-white text-[#3f2cbf] shadow-[0px_1px_2px_rgba(23,19,52,0.18)]"
                          : "text-[#3c4a60] hover:text-[#171334]"
                      }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-[18px]">
              <div className="flex flex-wrap items-baseline gap-x-[14px] gap-y-[6px]">
                <span className="text-[46px] font-bold leading-[1.1] text-[#171334]">
                  {record.rate}
                </span>
                <span className="text-[16px] leading-[24.8px] text-[#56637a]">
                  {record.rateDescription}
                </span>
              </div>

              <dl className="mt-[14px]">
                {record.fields.map((field) => (
                  <div
                    key={field.label}
                    className="flex flex-col gap-1 border-t border-[#e8e7f1] py-[10px] sm:flex-row sm:gap-[14px]"
                  >
                    <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                      {field.label}
                    </dt>
                    <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-[14px]">
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                {record.chip}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-[18px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Know the source, and what you may do with it.
            </h2>
            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              A publisher&rsquo;s name is not proof on its own. Each rate
              carries its original document, version and permitted use.
            </p>
            <div className="relative h-[348px] w-full overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src="/images/markets/currencies-fx/evidence-signing-document.webp"
                alt="Hand writing on a document with a pen"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
