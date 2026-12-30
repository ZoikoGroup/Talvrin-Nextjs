import { ReactNode } from "react";
import clsx from "clsx";
import Reveal from "@/components/ui/Reveal";

export const IMAGE_DIR = "/images/research/central-bank-research";

export const h2Class =
  "text-3xl font-bold leading-[1.1] tracking-[-0.88px] sm:text-4xl lg:text-[44px]";

export type Tone = "green" | "amber" | "violet" | "red" | "outline";

const toneClasses: Record<Tone, string> = {
  green: "border-transparent bg-[#dcf5e4] text-[#14592f]",
  amber: "border-transparent bg-[#fff0d2] text-[#7a4b00]",
  violet: "border-transparent bg-[#e7e2ff] text-[#3f2cbf]",
  red: "border-transparent bg-[#ffe3df] text-[#9a2018]",
  outline: "border-[#8d96a8] bg-white text-[#3c4a60]",
};

export function Badge({
  tone = "amber",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center whitespace-nowrap rounded-[7px] border px-[10px] py-[3px] text-[14px] font-semibold leading-[1.4]",
        toneClasses[tone],
      )}
    >
      {children}
    </span>
  );
}

/** Two-column section intro: heading on the left, supporting copy on the right. */
export function SectionIntro({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal className="grid grid-cols-1 items-end gap-5 lg:grid-cols-[minmax(0,1fr)_490px] lg:gap-[64px]">
      <h2 className={clsx(h2Class, "text-[#171334]")}>{title}</h2>
      <p className="text-[19px] leading-[1.5] text-[#46566d]">{children}</p>
    </Reveal>
  );
}

export function SegmentedControl<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex flex-wrap gap-[4px] rounded-[10px] bg-[#ebe9f7] p-[4px]"
    >
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={clsx(
              "min-h-[40px] cursor-pointer rounded-[7px] px-[16px] text-[15px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5a43ea]",
              isActive
                ? "bg-white text-[#3f2cbf] shadow-[0px_1px_3px_rgba(23,19,52,0.22)]"
                : "text-[#3c4a60] hover:text-[#171334]",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export type Detail = { label: string; value: string };

export function DetailList({
  items,
  className,
}: {
  items: readonly Detail[];
  className?: string;
}) {
  return (
    <dl className={className}>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-[minmax(0,110px)_minmax(0,1fr)] gap-x-3 border-t border-[#e5e4ea] py-[10px] text-[15px] leading-[22px] sm:grid-cols-[150px_minmax(0,1fr)]"
        >
          <dt className="text-[#56637a]">{item.label}</dt>
          <dd className="font-semibold text-[#171334]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
