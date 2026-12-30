import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const steps = [
  { title: "Ask", body: "Frame one clear question." },
  { title: "Discover", body: "Find sources that could answer it." },
  { title: "Inspect", body: "Open each one. Check who and when." },
  { title: "Understand", body: "Read it in its own context." },
  { title: "Build", body: "Write your view beside the evidence." },
  { title: "Watch", body: "Notice when a source changes." },
  { title: "Rethink", body: "Decide if your view still holds." },
];

export default function TrailSection() {
  return (
    <section className="relative overflow-hidden bg-[#1d1b18] py-16 lg:py-[100px]">
      <Image
        src={`${IMAGE_DIR}/trail-hikers-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#1d1b18]/[0.83]" />

      <Container className="relative">
        <Reveal>
          <h2 className={`${h2Class} text-white`}>
            New here? Walk the
            <br /> whole trail once.
          </h2>
          <p className="mt-[18px] max-w-[590px] text-[19px] leading-[1.5] text-[#f0ece2]">
            Seven steps, in this order. You can stop at any of them and pick it
            up again later.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-[52px]">
          <ol className="grid grid-cols-1 lg:grid-cols-7">
            {steps.map((step, idx) => (
              <li
                key={step.title}
                className="relative pb-[26px] pl-[64px] last:pb-0 lg:pb-0 lg:pl-0"
              >
                {idx < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[21px] top-[44px] border-l-2 border-dashed border-[#f5b83d] lg:bottom-auto lg:left-[44px] lg:right-0 lg:top-[21px] lg:border-l-0 lg:border-t-2"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 flex size-[44px] items-center justify-center rounded-full bg-[#f5b83d] text-[16px] font-semibold text-[#3d2500] lg:static"
                >
                  {idx + 1}
                </span>
                <h3 className="text-[19px] font-semibold leading-[28px] text-white lg:mt-[14px]">
                  {step.title}
                </h3>
                <p className="mt-[2px] text-[16px] leading-[25px] text-[#e6e1d6] lg:max-w-[172px]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Container>
    </section>
  );
}
