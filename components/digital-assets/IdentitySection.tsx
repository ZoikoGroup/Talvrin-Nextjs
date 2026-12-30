"use client";

import { useState } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface CandidateRecord {
  id: string;
  name: string;
  networkLabel: string;
  icon: string;
  status: string;
  statusClass: string;
  price: string;
  currency: string;
  observed: string;
  accentColor: string;
  summary: string;
  type: string;
  identifier: string;
  venuesCounted: string;
  source: string;
  method: string;
}

const candidates: CandidateRecord[] = [
  {
    id: "exa-native",
    name: "Example Asset",
    networkLabel: "EXA on its own network",
    icon: "/images/markets/digital-assets/icon-identity-gold-check.svg",
    status: "Current",
    statusClass: "bg-[#ddf5e5] text-[#13602f]",
    price: "106.60",
    currency: "USD",
    observed: "Price of one EXA, observed Jun 30, 2026, 00:00 UTC",
    accentColor: "border-[#2f9a57]",
    summary:
      "Identity, source and method have all been checked for this example.",
    type: "Native asset",
    identifier: "Built into Network A, so there is no contract",
    venuesCounted: "3 of 4 (one failed review)",
    source: "Example market data publisher",
    method: "Volume-weighted price, version 2",
  },
  {
    id: "exa-access-token",
    name: "Example Access Token",
    networkLabel: "EXA on Network B",
    icon: "/images/markets/digital-assets/icon-identity-purple-clock.svg",
    status: "Under review",
    statusClass: "bg-[#fff0d2] text-[#7a4b00]",
    price: "4.18",
    currency: "USD",
    observed: "Snapshot awaiting primary venue verification",
    accentColor: "border-[#c88a1e]",
    summary:
      "Same symbol as Example Asset, but a separate utility token issued via smart contract on Network B.",
    type: "Token (ERC-20 style contract)",
    identifier: "0x49c2...81f0 on Network B",
    venuesCounted: "1 of 2 (secondary venue excluded)",
    source: "Network B contract registry",
    method: "Waiting on primary liquidity check",
  },
  {
    id: "exa-bridged",
    name: "Example Asset, bridged",
    networkLabel: "EXA on Network C",
    icon: "/images/markets/digital-assets/icon-identity-bridged-link.svg",
    status: "Limited",
    statusClass: "bg-[#e7e2ff] text-[#3f2cbf]",
    price: "106.45",
    currency: "USD",
    observed: "Price of bridged representation, Jun 30, 2026, 00:00 UTC",
    accentColor: "border-[#6f5bff]",
    summary:
      "Backed by locked EXA held in a bridge contract. Carries bridge custody and smart-contract risk.",
    type: "Wrapped / bridged token",
    identifier: "0x91ab...33d8 (Bridge Vault v2, Network C)",
    venuesCounted: "2 of 2 decentralized pools",
    source: "Bridge contract & pool indexer",
    method: "Pool mid-price with peg-deviation note",
  },
  {
    id: "exa-imitation",
    name: "“Example Asset”",
    networkLabel: "EXA on Network B",
    icon: "/images/markets/digital-assets/icon-identity-red-x.svg",
    status: "Unverified copy",
    statusClass: "bg-[#fde5e2] text-[#97231a]",
    price: "—",
    currency: "",
    observed: "No approved market observation available",
    accentColor: "border-[#c5392c]",
    summary:
      "Reuses the EXA name and ticker without matching the issuer or verified contract identifier.",
    type: "Unverified token contract",
    identifier: "0xfe09...0012 on Network B (unrelated deployer)",
    venuesCounted: "0 (excluded from research coverage)",
    source: "Contract deployment log only",
    method: "Withheld — failed identity verification",
  },
];

export default function IdentitySection() {
  const [selectedId, setSelectedId] = useState<string>("exa-native");
  const active =
    candidates.find((item) => item.id === selectedId) ?? candidates[0];

  const rows = [
    { label: "Type", value: active.type },
    { label: "Identifier", value: active.identifier },
    { label: "Venues counted", value: active.venuesCounted },
    { label: "Source", value: active.source },
    { label: "Method", value: active.method },
  ];

  return (
    <section id="identity" className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-[64px]">
          <Reveal className="flex flex-col gap-[18px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              A symbol is not an identity.
            </h2>
            <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
              Symbols are not unique, and anyone can copy one. Search
              &ldquo;EXA&rdquo; in this example and four records come back. Pick
              one to see what is known about it.
            </p>

            <div className="mt-[8px] rounded-[16px] bg-[#f6f5fb] px-[14px] pb-[14px] pt-[26px]">
              <div
                role="listbox"
                aria-label="Records that share the symbol EXA"
                className="flex flex-col gap-[4px]"
              >
                {candidates.map((item) => {
                  const isSelected = item.id === selectedId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => setSelectedId(item.id)}
                      className={`flex min-h-[80px] w-full cursor-pointer items-center gap-[16px] rounded-[12px] border px-[18px] py-[14px] text-left transition-all ${
                        isSelected
                          ? "border-[#6f5bff] bg-white shadow-[0px_10px_15px_rgba(23,19,52,0.09)]"
                          : "border-transparent hover:bg-white/60"
                      }`}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={44}
                        height={44}
                        unoptimized
                        className="shrink-0"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[18px] font-bold leading-[1.55] text-[#171334]">
                          {item.name}
                        </span>
                        <span className="block text-[14.5px] leading-[1.5] text-[#56637a]">
                          {item.networkLabel}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-[16px] border border-[#e1e0ec] bg-white px-6 pb-[32px] pt-[30px] shadow-[0px_24px_30px_rgba(23,19,52,0.1)] sm:px-[34px]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <span
                className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${active.statusClass}`}
              >
                {active.status}
              </span>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Illustrative record
              </span>
            </div>

            <h3 className="pt-[17px] text-[26px] font-bold leading-[1.3] text-[#171334]">
              {active.name}
            </h3>

            <p className="pt-[6px] text-[#171334]">
              <span className="text-[48px] font-bold leading-[1.1] sm:text-[56px]">
                {active.price}
              </span>
              {active.currency && (
                <span className="ml-[12px] text-[24px] font-semibold leading-[1.1]">
                  {active.currency}
                </span>
              )}
            </p>

            <p className="pb-[18px] pt-[6px] text-[16px] leading-[24.8px] text-[#56637a]">
              {active.observed}
            </p>

            <p
              className={`border-l-4 ${active.accentColor} pl-[16px] text-[16px] leading-[24.8px] text-[#171334]`}
            >
              {active.summary}
            </p>

            <dl className="mt-[20px]">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-t border-[#e8e7f1] py-[10px] sm:flex-row sm:gap-[14px]"
                >
                  <dt className="w-[148px] shrink-0 text-[15px] leading-[1.45] text-[#56637a]">
                    {row.label}
                  </dt>
                  <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
