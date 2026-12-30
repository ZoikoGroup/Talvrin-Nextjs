"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

type StatusKind = "yes" | "no" | "link" | "check";

interface PermissionRow {
  action: string;
  subtitle: string;
  status: StatusKind;
  statusLabel: string;
}

interface MaterialKind {
  id: string;
  label: string;
  rows: PermissionRow[];
}

const BADGE_CLASSES: Record<StatusKind, string> = {
  yes: "bg-[#ddf5e5] text-[#13602f]",
  no: "bg-[#fde5e2] text-[#97231a]",
  link: "bg-[#fff0d2] text-[#7a4b00]",
  check: "bg-[#e7e2ff] text-[#3f2cbf]",
};

const MATERIAL_KINDS: MaterialKind[] = [
  {
    id: "public-record",
    label: "Public record",
    rows: [
      { action: "View it", subtitle: "Read it on screen", status: "yes", statusLabel: "Yes" },
      {
        action: "Export it",
        subtitle: "Save a copy for yourself",
        status: "check",
        statusLabel: "Check source notice",
      },
      {
        action: "Share it",
        subtitle: "Show it to another person",
        status: "yes",
        statusLabel: "With source attribution",
      },
      {
        action: "Use it in software",
        subtitle: "Through an API",
        status: "check",
        statusLabel: "Subject to publisher terms",
      },
      {
        action: "Republish it",
        subtitle: "Pass it on to the public",
        status: "check",
        statusLabel: "Subject to source license",
      },
      {
        action: "Build on it",
        subtitle: "Make a new figure or index from it",
        status: "check",
        statusLabel: "Check issuer restrictions",
      },
    ],
  },
  {
    id: "licensed-data",
    label: "Licensed data",
    rows: [
      { action: "View it", subtitle: "Read it on screen", status: "yes", statusLabel: "Yes" },
      {
        action: "Export it",
        subtitle: "Save a copy for yourself",
        status: "no",
        statusLabel: "No",
      },
      {
        action: "Share it",
        subtitle: "Show it to another person",
        status: "link",
        statusLabel: "Link only",
      },
      {
        action: "Use it in software",
        subtitle: "Through an API",
        status: "no",
        statusLabel: "No",
      },
      {
        action: "Republish it",
        subtitle: "Pass it on to the public",
        status: "no",
        statusLabel: "No",
      },
      {
        action: "Build on it",
        subtitle: "Make a new figure or index from it",
        status: "no",
        statusLabel: "No",
      },
    ],
  },
  {
    id: "talvrin-text",
    label: "Talvrin text",
    rows: [
      { action: "View it", subtitle: "Read it on screen", status: "yes", statusLabel: "Yes" },
      {
        action: "Export it",
        subtitle: "Save a copy for yourself",
        status: "link",
        statusLabel: "Personal review only",
      },
      {
        action: "Share it",
        subtitle: "Show it to another person",
        status: "link",
        statusLabel: "Link only",
      },
      {
        action: "Use it in software",
        subtitle: "Through an API",
        status: "no",
        statusLabel: "No",
      },
      {
        action: "Republish it",
        subtitle: "Pass it on to the public",
        status: "no",
        statusLabel: "Written permission only",
      },
      {
        action: "Build on it",
        subtitle: "Make a new figure or index from it",
        status: "no",
        statusLabel: "No",
      },
    ],
  },
];

export default function DataRightsSection() {
  const [selectedId, setSelectedId] = useState("licensed-data");
  const current =
    MATERIAL_KINDS.find((item) => item.id === selectedId) ?? MATERIAL_KINDS[1];

  return (
    <section id="data-rights" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Being able to see it does
              <br />
              not mean you may share it.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Choose a kind of material. The answer comes from its owner’s terms, not from whether a
              button exists.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center justify-between gap-3.5">
          <div
            className="inline-flex flex-wrap gap-1 rounded-[10px] bg-[#ebe9f7] p-1"
            role="tablist"
            aria-label="Kind of material"
          >
            {MATERIAL_KINDS.map((kind) => {
              const active = kind.id === current.id;
              return (
                <button
                  key={kind.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(kind.id)}
                  className={`min-h-[40px] rounded-[7px] px-4 text-[15px] font-semibold transition-all ${
                    active
                      ? "bg-white text-[#3f2cbf] shadow-[0_1px_2px_rgba(23,19,52,0.18)]"
                      : "text-[#3c4a60] hover:text-[#171334]"
                  }`}
                >
                  {kind.label}
                </button>
              );
            })}
          </div>

          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Illustrative rights
          </span>
        </Reveal>

        <Reveal
          delay={0.12}
          className="mt-5 overflow-hidden rounded-[16px] bg-white grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
        >
          <div className="relative min-h-[340px] lg:min-h-[548px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/data-rights-desk.webp`}
              alt="Researcher reviewing licensed market terms at a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 413px"
              className="object-cover"
            />
          </div>

          <div className="px-6 pb-8 pt-[26px] sm:px-[38px]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr>
                  <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Use
                  </th>
                  <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                    Allowed?
                  </th>
                </tr>
              </thead>
              <tbody>
                {current.rows.map((row) => (
                  <tr key={row.action} className="border-t border-[#e5e4ea]">
                    <th className="px-3.5 py-[13px] align-middle font-normal">
                      <span className="block text-[15px] font-semibold leading-[1.55] text-[#171334]">
                        {row.action}
                      </span>
                      <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                        {row.subtitle}
                      </span>
                    </th>
                    <td className="px-3.5 py-[13px] align-middle">
                      <span
                        className={`inline-flex items-center rounded-[7px] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] ${
                          BADGE_CLASSES[row.status]
                        }`}
                      >
                        {row.statusLabel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[16px] leading-[1.55] text-[#56637a]">
            “Not known” is treated as “no” until someone has checked.
          </p>
          <Link
            href="/trust/data-rights"
            className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
          >
            Read about Data Rights →
          </Link>
        </div>
      </Container>
    </section>
  );
}
