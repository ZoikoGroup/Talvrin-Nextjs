import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const DIRECTORY_GROUPS = [
  {
    heading: "Research",
    links: [
      {
        title: "Evidence Standards →",
        subtitle: "What counts as a source",
        href: "/trust/evidence-standards",
      },
      {
        title: "AI Principles →",
        subtitle: "Where AI helps, and where it stops",
        href: "/trust/ai-principles",
      },
    ],
  },
  {
    heading: "Rights",
    links: [
      {
        title: "Data Rights →",
        subtitle: "View, copy, share",
        href: "/trust/data-rights",
      },
      {
        title: "Global Data Governance →",
        subtitle: "Data across borders",
        href: "/trust/global-data-governance",
      },
    ],
  },
  {
    heading: "Protection",
    links: [
      {
        title: "Privacy →",
        subtitle: "Personal information",
        href: "/trust/privacy",
      },
      {
        title: "Security →",
        subtitle: "How things are protected",
        href: "/trust/security",
      },
    ],
  },
  {
    heading: "Company and service",
    links: [
      {
        title: "Trust Center →",
        subtitle: "Where to start",
        href: "/trust/trust-center",
      },
      {
        title: "Compliance Disclosures →",
        subtitle: "Exact legal wording",
        href: "/trust/compliance-disclosures",
      },
      {
        title: "Service Status →",
        subtitle: "What is working now",
        href: "/trust/service-status",
      },
    ],
  },
];

export default function ResourcesDirectorySection() {
  return (
    <section id="resources" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              The pages that hold the detail.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              This page is the introduction. For exact rules, go to the page that owns the topic.
              All of them are open, with no form to fill in.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DIRECTORY_GROUPS.map((group, idx) => (
            <Reveal key={group.heading} delay={0.04 * idx}>
              <div>
                <h3 className="pb-3 text-[21px] font-bold leading-[27.3px] text-[#171334]">
                  {group.heading}
                </h3>
                <div className="divide-y divide-[#d5d3e4] border-t border-[#d5d3e4]">
                  {group.links.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group block py-3.5 transition-colors hover:text-[#5a43ea]"
                    >
                      <span className="block text-[16px] font-bold leading-[1.55] text-[#171334] group-hover:text-[#5a43ea]">
                        {item.title}
                      </span>
                      <span className="block text-[16px] leading-[1.55] text-[#46566d]">
                        {item.subtitle}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-8">
          <div className="relative h-[260px] sm:h-[330px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/resources-landscape.webp`}
              alt="Wide view of workstation and keyboard for open governance documentation"
              fill
              sizes="(max-width: 1280px) 100vw, 1240px"
              className="object-cover"
            />
          </div>
          <p className="mt-4 text-[16px] leading-[1.55] text-[#56637a]">
            Some of these pages are still being prepared. There are no policy documents to download
            yet.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
