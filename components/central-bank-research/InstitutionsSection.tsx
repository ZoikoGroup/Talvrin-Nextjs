"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, IMAGE_DIR, SectionIntro } from "./shared";

const institutions = [
  {
    name: "Example Bank of Northland",
    type: "Central bank",
    place: "Northland",
    region: "North",
    covered: true,
    image: "institution-northland",
    alt: "White weatherboard house on a tree-lined street",
  },
  {
    name: "Example Monetary Authority of Eastmark",
    type: "Monetary authority",
    place: "Eastmark",
    region: "East",
    covered: true,
    image: "institution-eastmark",
    alt: "Golden pavilion beside a pond with pine trees",
  },
  {
    name: "Example Reserve Bank of Southbay",
    type: "Central bank",
    place: "Southbay",
    region: "South",
    covered: true,
    image: "institution-southbay",
    alt: "Cliffside town above the sea at dusk",
  },
  {
    name: "Example Bank of Westhaven",
    type: "Central bank",
    place: "Westhaven",
    region: "West",
    covered: false,
    image: "institution-westhaven",
    alt: "Stone bridge over a river at sunset",
  },
  {
    name: "Example Currency Union Bank",
    type: "Shared by several countries",
    place: "Example Union",
    region: "Multi-country",
    covered: false,
    image: "institution-currency-union",
    alt: "Canal between red-brick warehouses",
  },
  {
    name: "Example Currency Board of Harbour City",
    type: "Currency board",
    place: "Harbour City",
    region: "East",
    covered: false,
    image: "institution-harbour-city",
    alt: "Coastal city towers lit up at night",
  },
];

const regions = ["North", "East", "South", "West", "Multi-country"];

const fieldClass =
  "h-[50px] w-full rounded-[8px] border border-[#c4c2d6] bg-white px-[14px] text-[16px] text-[#171334] placeholder:text-[#6b7280] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5a43ea]";

export default function InstitutionsSection() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");

  const needle = query.trim().toLowerCase();
  const results = institutions.filter(
    (item) =>
      (!region || item.region === region) &&
      `${item.name} ${item.place}`.toLowerCase().includes(needle),
  );

  return (
    <section
      id="institutions"
      className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
    >
      <Container>
        <SectionIntro title="Find an institution.">
          Being on this list means we know who the institution is. It does not
          mean its decisions are covered yet.
        </SectionIntro>

        <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-[minmax(0,458px)_minmax(0,286px)]">
          <div>
            <label
              htmlFor="cbr-institution"
              className="mb-[7px] block text-[14.5px] font-semibold leading-[1.4] text-[#46566d]"
            >
              Institution or place
            </label>
            <input
              id="cbr-institution"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Northland"
              className={fieldClass}
            />
          </div>
          <div>
            <label
              htmlFor="cbr-region"
              className="mb-[7px] block text-[14.5px] font-semibold leading-[1.4] text-[#46566d]"
            >
              Region
            </label>
            <div className="relative">
              <select
                id="cbr-region"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
                className={`${fieldClass} cursor-pointer appearance-none pr-[44px]`}
              >
                <option value="">All regions</option>
                {regions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-[12px] top-[16px] size-[18px] text-[#5a43ea]"
                strokeWidth={2.2}
              />
            </div>
          </div>
        </div>

        <div className="mt-[26px] flex flex-wrap items-center justify-between gap-3">
          <p
            aria-live="polite"
            className="text-[16px] font-semibold text-[#171334]"
          >
            {results.length}{" "}
            {results.length === 1 ? "institution" : "institutions"}
          </p>
          <Badge>Fictional institutions</Badge>
        </div>

        {results.length > 0 ? (
          <ul className="mt-[24px] grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <Reveal
                as="li"
                key={item.name}
                className="flex flex-col overflow-hidden rounded-[16px] bg-white shadow-[0px_10px_30px_0px_rgba(23,19,52,0.07)]"
              >
                <div className="relative h-[170px]">
                  <Image
                    src={`${IMAGE_DIR}/${item.image}.webp`}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start p-[22px]">
                  <h3 className="text-[21px] font-semibold leading-[27px] text-[#171334]">
                    {item.name}
                  </h3>
                  <p className="mb-[16px] mt-[4px] text-[16px] leading-[24px] text-[#56637a]">
                    {item.type}, {item.place}
                  </p>
                  <div className="mt-auto">
                    <Badge tone={item.covered ? "amber" : "outline"}>
                      {item.covered ? "Partly covered" : "Not yet covered"}
                    </Badge>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        ) : (
          <div className="mt-[24px] rounded-[16px] bg-white p-[32px] text-[17px] text-[#46566d]">
            <p>No institution matches that search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setRegion("");
              }}
              className="mt-[8px] cursor-pointer font-semibold text-[#5a43ea] hover:underline"
            >
              Clear the search
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
