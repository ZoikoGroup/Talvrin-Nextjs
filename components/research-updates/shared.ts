import type { Tone } from "@/components/central-bank-research/shared";

export const IMAGE_DIR = "/images/research/research-updates";

export type Label =
  | "New"
  | "Updated"
  | "Corrected"
  | "Reviewed"
  | "Archived"
  | "Retracted";

export const labelTone: Record<Label, Tone> = {
  New: "green",
  Updated: "violet",
  Corrected: "amber",
  Reviewed: "outline",
  Archived: "outline",
  Retracted: "red",
};

export const primaryButton =
  "inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
