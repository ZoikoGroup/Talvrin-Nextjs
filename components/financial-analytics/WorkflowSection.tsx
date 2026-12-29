import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const workflowSteps = [
  {
    number: "1",
    title: "Discover",
    subtitle: "Start from a question",
    icon: "/images/product/financial-analytics/icon-step-discover.svg",
    href: "#analysis",
  },
  {
    number: "2",
    title: "Select a metric",
    subtitle: "Search or browse",
    icon: "/images/product/financial-analytics/icon-step-select-metric.svg",
    href: "#analysis",
  },
  {
    number: "3",
    title: "Check the definition",
    subtitle: "Formula, unit, standard",
    icon: "/images/product/financial-analytics/icon-step-check-definition.svg",
    href: "#analysis",
  },
  {
    number: "4",
    title: "Compare",
    subtitle: "After the fit checks",
    icon: "/images/product/financial-analytics/icon-step-compare.svg",
    href: "#compare",
  },
  {
    number: "5",
    title: "Verify the source",
    subtitle: "Read the original",
    icon: "/images/product/financial-analytics/icon-step-verify-source.svg",
    href: "#evidence",
  },
  {
    number: "6",
    title: "Save the view",
    subtitle: "With its evidence",
    icon: "/images/product/financial-analytics/icon-step-save-view.svg",
    href: "#share",
  },
  {
    number: "7",
    title: "Monitor",
    subtitle: "See what changed",
    icon: "/images/product/financial-analytics/icon-step-monitor.svg",
    href: "#monitoring",
  },
];

export default function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="relative overflow-hidden bg-[#0a1030] py-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[430px] lg:left-[36%]"
      >
        <Image
          src="/images/product/financial-analytics/workflow-backdrop.webp"
          alt=""
          fill
          sizes="(min-width: 1024px) 64vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 16, 48, 0.1) 0%, rgba(10, 16, 48, 0.15) 29.625%, rgb(10, 16, 48) 60.661%), linear-gradient(90deg, rgb(10, 16, 48) 36%, rgba(10, 16, 48, 0.55) 58%, rgba(10, 16, 48, 0.12) 85%)",
        }}
      />

      <Container className="relative">
        <Reveal className="flex flex-col items-start gap-[18px]">
          <h2 className="max-w-[560px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            From first question to a view you can keep checking.
          </h2>
          <p className="max-w-[520px] text-[19px] leading-[1.5] text-[#d5d8ec]">
            Seven steps, and each one leaves a record you can go back to. Jump
            to any of them below.
          </p>
        </Reveal>

        <ol className="mt-[80px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 md:grid-cols-4 lg:mt-[112px] lg:grid-cols-7">
          {workflowSteps.map((step, index) => (
            <Reveal
              key={step.number}
              as="li"
              delay={index * 0.04}
              className="flex"
            >
              <Link
                href={step.href}
                className="flex w-full flex-col gap-[10px] rounded-[12px] border border-[#4b4a8c] bg-[#121846]/86 px-[16px] pb-[20px] pt-[18px] transition-colors hover:border-[#6f5bff] hover:bg-[#19205a]"
              >
                <div className="flex items-center justify-between">
                  <Image
                    src={step.icon}
                    alt=""
                    width={25}
                    height={25}
                    unoptimized
                    className="shrink-0"
                  />
                  <span className="text-[16px] font-semibold leading-[1.55] text-[#cfc6ff]">
                    {step.number}
                  </span>
                </div>
                <div className="flex flex-col gap-[4px]">
                  <b className="text-[17px] font-bold leading-[1.3] text-white">
                    {step.title}
                  </b>
                  <span className="text-[14.5px] leading-[1.5] text-[#d5d8ec]">
                    {step.subtitle}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
