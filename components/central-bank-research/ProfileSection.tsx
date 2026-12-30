import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, DetailList, h2Class, IMAGE_DIR } from "./shared";

const profile = [
  { label: "Type", value: "Central bank" },
  { label: "Place", value: "Northland" },
  { label: "Main task", value: "Keep prices stable" },
  { label: "Set out in", value: "Example Bank Act, section 4" },
  { label: "Main tool", value: "Target range for the overnight rate" },
  { label: "Other tools", value: "Bond purchases, reserve requirement" },
  { label: "Known gap", value: "Speeches before 2024 are not collected" },
];

export default function ProfileSection() {
  return (
    <section id="profile" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[490px_minmax(0,1fr)] lg:gap-[64px]">
          <Reveal className="relative h-[380px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[600px]">
            <Image
              src={`${IMAGE_DIR}/profile-analyst-workstation.webp`}
              alt="Analyst working at a desk with several monitors"
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={`${h2Class} text-[#171334]`}>
              Know who is deciding, and what they are allowed to decide.
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              Central banks do not all have the same job. A profile sets out the
              role in the institution’s own words, with the law or document it
              comes from.
            </p>
            <div className="mb-[12px] mt-[24px] flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[23px] font-semibold leading-[1.3] text-[#171334]">
                Example Bank of Northland
              </h3>
              <Badge>Illustrative profile</Badge>
            </div>
            <DetailList items={profile} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
