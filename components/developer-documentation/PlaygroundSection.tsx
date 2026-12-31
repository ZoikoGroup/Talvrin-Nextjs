"use client";

import { useState } from "react";
import Image from "next/image";
import { IMAGE_DIR } from "./shared";

type FieldKey = "publisher" | "version" | "published" | "unit";

const FIELDS: { key: FieldKey; label: string }[] = [
  { key: "publisher", label: "Publisher" },
  { key: "version", label: "Version" },
  { key: "published", label: "Published date" },
  { key: "unit", label: "Unit" },
];

export default function PlaygroundSection() {
  const [lang, setLang] = useState<"js" | "py">("js");
  const [enabled, setEnabled] = useState<Record<FieldKey, boolean>>({
    publisher: true,
    version: true,
    published: true,
    unit: true,
  });

  function toggleField(key: FieldKey) {
    setEnabled((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const missingKeys = FIELDS.filter((f) => !enabled[f.key]).map((f) => f.key);
  const answerFormatted =
    missingKeys.length === 0
      ? "[]"
      : `[${missingKeys.map((k) => `"${k}"`).join(", ")}]`;

  const jsCode = [
    'const needed = ["publisher", "version", "published", "unit"];',
    "",
    "function missing(record) {",
    "  return needed.filter((name) => record[name] == null);",
    "}",
    "",
    "// an empty list means nothing is missing",
    "console.log(missing({",
    '  publisher: "Example Statistics Office",',
    "  version: 2,",
    '  published: "2026-06-22",',
    '  unit: "percent"',
    "}));",
  ];

  const pyCode = [
    'needed = ["publisher", "version", "published", "unit"]',
    "def missing(record):",
    "  return [name for name in needed if record.get(name) is None]",
    "",
    "# an empty list means nothing is missing",
    "print(missing({",
    '  "publisher": "Example Statistics Office",',
    '  "version": 2,',
    '  "published": "2026-06-22",',
    '  "unit": "percent",',
    "}))",
  ];

  return (
    <section className="w-full bg-white px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[52px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[40px]">
        <div className="grid grid-cols-1 gap-[32px] lg:min-h-[260px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-[56px]">
          <div className="flex flex-col gap-[18px]">
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Try the idea on your own data.
            </h2>
            <p className="max-w-[640px] text-[19px] font-normal leading-[1.5] text-[#46566D]">
              You do not need Talvrin for this. The short program below asks one
              <br className="hidden lg:inline" /> question of any record: is something important missing?
            </p>
          </div>

          <div className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[260px]">
            <Image
              src={`${IMAGE_DIR}/code-screen.webp`}
              alt="Lines of code on a dark computer screen"
              fill
              sizes="(max-width: 1024px) 100vw, 493px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[28px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
          <div className="flex flex-col overflow-hidden rounded-[16px] bg-[#0D1230]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-[24px] py-[14px]">
                <span className="text-[15px] font-normal leading-[1.4] text-[#E8E9F7]">
                  Works as it is. No account needed.
                </span>
                <div
                  role="tablist"
                  aria-label="Programming language"
                  className="flex gap-[4px] rounded-[10px] bg-[#EBE9F7] p-[4px]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lang === "js"}
                    onClick={() => setLang("js")}
                    className={`cursor-pointer rounded-[7px] px-[14px] py-[6px] text-[15px] font-semibold leading-[1.4] transition-all ${
                      lang === "js"
                        ? "bg-white text-[#3F2CBF] shadow-[0px_1px_4px_0px_rgba(23,19,52,0.18)]"
                        : "text-[#3C4A60] hover:text-[#171334]"
                    }`}
                  >
                    JavaScript
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={lang === "py"}
                    onClick={() => setLang("py")}
                    className={`cursor-pointer rounded-[7px] px-[14px] py-[6px] text-[15px] font-semibold leading-[1.4] transition-all ${
                      lang === "py"
                        ? "bg-white text-[#3F2CBF] shadow-[0px_1px_4px_0px_rgba(23,19,52,0.18)]"
                        : "text-[#3C4A60] hover:text-[#171334]"
                    }`}
                  >
                    Python
                  </button>
                </div>
              </div>

              <pre
                className="overflow-x-auto px-[24px] pt-[20px] pb-[19px] text-[15px] font-normal leading-[1.75]"
                style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
              >
                {(lang === "js" ? jsCode : pyCode).map((line, idx) => (
                  <code
                    key={idx}
                    className={`block whitespace-pre ${
                      line.startsWith("//") || line.startsWith("#")
                        ? "text-[#A9B0CF]"
                        : "text-[#E8E9F7]"
                    }`}
                  >
                    {line || " "}
                  </code>
                ))}
              </pre>
            </div>

            <p className="border-t border-white/15 px-[24px] pt-[16px] pb-[18px] text-[15px] font-normal leading-[1.5] text-[#E8E9F7]">
              To run it, save the text in a file and type{" "}
              <code
                className="text-[#8FE3B4]"
                style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
              >
                {lang === "js" ? "node check.js" : "python check.py"}
              </code>
            </p>
          </div>

          <div className="flex flex-col gap-[6px] rounded-[16px] bg-[#F6F5FB] px-[28px] pt-[31px] pb-[34px] sm:px-[34px]">
            <h3 className="text-[22px] font-bold leading-[1.3] text-[#171334]">
              Switch a detail off
            </h3>
            <p className="text-[16px] font-normal leading-[24.8px] text-[#46566D]">
              Then see what the program would answer.
            </p>

            <div
              role="group"
              aria-label="Details in the record"
              className="flex flex-col gap-[10px] pt-[12px]"
            >
              {FIELDS.map((field) => {
                const isOn = enabled[field.key];
                return (
                  <button
                    key={field.key}
                    type="button"
                    onClick={() => toggleField(field.key)}
                    aria-pressed={!isOn}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] border px-[16px] py-[13.6px] text-left transition-colors ${
                      isOn
                        ? "border-[#C9C4E6] bg-white hover:border-[#5A43EA]"
                        : "border-[#5A43EA] bg-[#EFECFF]"
                    }`}
                  >
                    <span className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
                      {field.label}
                    </span>
                    <span
                      className={`text-[16px] font-normal leading-[24.8px] ${
                        isOn ? "text-[#171334]" : "font-semibold text-[#5A43EA]"
                      }`}
                    >
                      {isOn ? "There" : "Missing"}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-[16px] flex flex-col gap-[4px] rounded-[12px] bg-white px-[20px] pt-[20px] pb-[18px]">
              <p className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
                Answer
              </p>
              <p
                className="text-[17px] font-bold leading-[1.55] text-[#171334]"
                style={{ fontFamily: "Consolas, ui-monospace, SFMono-Regular, Menlo, monospace" }}
              >
                {answerFormatted}
              </p>
              <p className="pt-[4px] text-[16px] font-normal leading-[24.8px] text-[#171334]">
                {missingKeys.length === 0 ? (
                  <>
                    Nothing is missing. That does not make the figure right,
                    <br className="hidden sm:inline" /> only checkable.
                  </>
                ) : (
                  <>
                    {missingKeys.length}{" "}
                    {missingKeys.length === 1 ? "detail is" : "details are"}{" "}
                    missing. Do not treat the record as complete until it is filled or marked unknown.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
