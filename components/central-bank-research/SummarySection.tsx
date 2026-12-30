import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, h2Class, IMAGE_DIR, type Tone } from "./shared";

const texts: { label: string; tone: Tone; title: string; body: string }[] = [
  {
    label: "Official text",
    tone: "green",
    title:
      "“The Committee decided to raise the target range to 4.00 to 4.25 percent.”",
    body: "Example Bank of Northland, statement, paragraph 3. This is the evidence.",
  },
  {
    label: "Talvrin interpretation",
    tone: "violet",
    title:
      "The range moved up by a quarter point, the third rise since April 2025.",
    body: "Our reading, based on the statement and the record above.",
  },
  {
    label: "AI-assisted summary",
    tone: "amber",
    title: "The bank made borrowing more expensive.",
    body: "Helps you find your place. It has no source of its own, so it proves nothing.",
  },
];

export default function SummarySection() {
  return (
    <section className="relative overflow-hidden bg-[#0a0a18] py-16 lg:py-[96px]">
      <Image
        src={`${IMAGE_DIR}/summary-night-sky-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#060814]/25" />

      <Container className="relative">
        <Reveal>
          <h2 className={`${h2Class} text-white`}>
            A summary can point the way.
            <br className="hidden sm:block" /> The source is the thing itself.
          </h2>
          <p className="mt-[18px] max-w-[560px] text-[19px] leading-[1.5] text-[#eceaf6]">
            These three texts are about one announcement. Only the first is
            official.
          </p>
        </Reveal>

        <ul className="mt-[40px] grid grid-cols-1 gap-[18px] lg:grid-cols-3">
          {texts.map((item, idx) => (
            <Reveal
              as="li"
              key={item.label}
              delay={idx * 0.08}
              className="rounded-[16px] bg-white px-[28px] pb-[28px] pt-[26px]"
            >
              <Badge tone={item.tone}>{item.label}</Badge>
              <h3 className="mt-[16px] text-[21px] font-semibold leading-[29px] text-[#171334]">
                {item.title}
              </h3>
              <p className="mt-[14px] text-[16px] leading-[25px] text-[#56637a]">
                {item.body}
              </p>
            </Reveal>
          ))}
        </ul>

        <div className="mt-[22px]">
          <Badge>Illustrative</Badge>
        </div>
      </Container>
    </section>
  );
}
