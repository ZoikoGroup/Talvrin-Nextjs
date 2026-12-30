import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, h2Class, IMAGE_DIR, type Tone } from "./shared";

type Coverage = "Covered" | "Partial" | "Not covered" | "Unknown";

const coverageTone: Record<Coverage, Tone> = {
  Covered: "green",
  Partial: "amber",
  "Not covered": "outline",
  Unknown: "violet",
};

const rows: {
  institution: string;
  decisions: Coverage;
  documents: Coverage;
  history: string;
  rights: string;
}[] = [
  {
    institution: "Example Bank of Northland",
    decisions: "Covered",
    documents: "Partial",
    history: "January 2025",
    rights: "Full text allowed",
  },
  {
    institution: "Example Monetary Authority of Eastmark",
    decisions: "Partial",
    documents: "Partial",
    history: "March 2026",
    rights: "Short quotes only",
  },
  {
    institution: "Example Reserve Bank of Southbay",
    decisions: "Partial",
    documents: "Not covered",
    history: "June 2026",
    rights: "Unknown, so details only",
  },
  {
    institution: "Example Bank of Westhaven",
    decisions: "Not covered",
    documents: "Unknown",
    history: "None",
    rights: "Not checked",
  },
];

const columns = [
  "Institution",
  "Decisions",
  "Documents",
  "History from",
  "Rights to show text",
];

export default function CoverageSection() {
  return (
    <section
      id="coverage"
      className="relative scroll-mt-20 overflow-hidden bg-[#041a28] py-16 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/coverage-island-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,20,34,0.4)_0%,rgba(4,20,34,0.62)_35%,rgba(4,20,34,0.7)_100%)]"
      />

      <Container className="relative">
        <Reveal>
          <h2 className={`${h2Class} text-white`}>
            Our map has edges.
            <br /> Here is where they are.
          </h2>
          <p className="mt-[18px] max-w-[560px] text-[19px] leading-[1.5] text-[#e6ebf3]">
            An institution can be on the register while none of its documents
            are covered. This example shows how each gap would be marked.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-[28px]">
          <div className="overflow-x-auto rounded-[16px] bg-white px-[20px] pb-[14px] pt-[30px]">
            <table className="w-full min-w-[860px] text-left text-[15px] leading-[23px] text-[#171334]">
              <caption className="sr-only">
                Illustrative coverage by institution
              </caption>
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th
                      key={column}
                      scope="col"
                      className="px-[14px] py-[13px] text-[14px] font-semibold text-[#56637a]"
                    >
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.institution} className="border-t border-[#e5e4ea]">
                    <th scope="row" className="px-[14px] py-[13px] font-semibold">
                      {row.institution}
                    </th>
                    <td className="px-[14px] py-[13px]">
                      <Badge tone={coverageTone[row.decisions]}>
                        {row.decisions}
                      </Badge>
                    </td>
                    <td className="px-[14px] py-[13px]">
                      <Badge tone={coverageTone[row.documents]}>
                        {row.documents}
                      </Badge>
                    </td>
                    <td className="px-[14px] py-[13px]">{row.history}</td>
                    <td className="px-[14px] py-[13px]">{row.rights}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-[28px] flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <div className="flex flex-wrap items-center gap-[8px]">
              <Badge>Illustrative table</Badge>
              <p className="text-[16px] leading-[25px] text-[#e6ebf3]">
                Talvrin’s actual coverage has not been confirmed.
              </p>
            </div>
            <Link
              href="/trust/evidence-standards"
              className="text-[16px] font-semibold text-[#cfc6ff] hover:underline"
            >
              Read the evidence standards <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
