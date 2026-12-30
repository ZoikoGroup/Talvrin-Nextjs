import Image from "next/image";
import {
  Archive,
  Check,
  FilePen,
  FilePlus,
  FileX,
  SpellCheck,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR, type Label } from "./shared";

const labels: { name: Label; meaning: string; icon: LucideIcon }[] = [
  { name: "New", meaning: "Published for the first time.", icon: FilePlus },
  {
    name: "Updated",
    meaning: "Something of substance was added or revised.",
    icon: FilePen,
  },
  {
    name: "Corrected",
    meaning: "Something was wrong and has been fixed.",
    icon: SpellCheck,
  },
  {
    name: "Reviewed",
    meaning: "Checked again. Nothing needed to change.",
    icon: Check,
  },
  {
    name: "Archived",
    meaning: "No longer current. It was not wrong.",
    icon: Archive,
  },
  {
    name: "Retracted",
    meaning: "Should not be relied on. A notice stays.",
    icon: FileX,
  },
];

export default function LabelsSection() {
  return (
    <section className="bg-[#f6f5fb] py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[490px_minmax(0,1fr)] lg:gap-[64px]">
          <Reveal className="relative h-[380px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[620px]">
            <Image
              src={`${IMAGE_DIR}/labels-developer-desk.webp`}
              alt="Person typing at a desk with a laptop and two monitors"
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={`${h2Class} text-[#171334]`}>
              Six words for six different things.
            </h2>
            <p className="mt-[16px] text-[19px] leading-[1.5] text-[#46566d]">
              “Updated” can hide a lot. Each label below has one meaning and is
              never swapped for another.
            </p>
            <dl className="mt-[24px] grid grid-cols-1 gap-x-[40px] sm:grid-cols-2">
              {labels.map(({ name, meaning, icon: Icon }) => (
                <div
                  key={name}
                  className="relative min-h-[119px] border-t border-[#dcdaea] pb-[18px] pl-[60px] pt-[20px]"
                >
                  <dt className="text-[20px] font-semibold leading-[28px] text-[#171334]">
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.9}
                      className="absolute left-0 top-[20px] size-[34px] text-[#5a43ea]"
                    />
                    {name}
                  </dt>
                  <dd className="text-[16px] leading-[25px] text-[#56637a]">
                    {meaning}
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
