import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import {
  Badge,
  h2Class,
  type Tone,
} from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const labels: { name: string; tone: Tone; meaning: string }[] = [
  { name: "Released", tone: "green", meaning: "You can use it now." },
  {
    name: "Limited",
    tone: "amber",
    meaning: "Only some people or places have it.",
  },
  {
    name: "Not released",
    tone: "outline",
    meaning: "Described, but not available. No date is promised.",
  },
  {
    name: "Retired",
    tone: "red",
    meaning: "Going away. The guide says what to use instead.",
  },
  {
    name: "Temporarily down",
    tone: "violet",
    meaning: "Normally available, not working right now.",
  },
];

export default function AvailabilitySection() {
  return (
    <section className="bg-white py-16 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[490px_minmax(0,1fr)] lg:gap-[64px]">
          <Reveal className="relative h-[380px] overflow-hidden rounded-[16px] bg-[#171334] lg:h-[600px]">
            <Image
              src={`${IMAGE_DIR}/availability-home-office.webp`}
              alt="Person typing at a desk in a home office"
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={`${h2Class} text-[#171334]`}>
              A guide is not proof
              <br className="hidden sm:block" /> that a feature exists.
            </h2>
            <p className="mt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              Each guide would say whether the thing it describes is ready to
              use. These are the five labels.
            </p>
            <dl className="mt-[24px]">
              {labels.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-1 items-center gap-x-[24px] gap-y-2 border-t border-[#dcdaea] py-[20px] sm:grid-cols-[174px_minmax(0,1fr)]"
                >
                  <dt>
                    <Badge tone={item.tone}>{item.name}</Badge>
                  </dt>
                  <dd className="text-[16px] leading-[25px] text-[#171334]">
                    {item.meaning}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-[16px] rounded-[12px] bg-[#fff5df] px-[22px] py-[19px] text-[16px] leading-[25px] text-[#171334]">
              Availability has not been confirmed for any Talvrin feature on
              this page, including workspaces, monitoring and support.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
