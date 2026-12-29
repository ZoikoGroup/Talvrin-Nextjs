import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    number: "1",
    lead: "Send a request.",
    body: "Tell us which markets and questions you research.",
  },
  {
    number: "2",
    lead: "We review it.",
    body: "Access depends on coverage, data rights and your role.",
  },
  {
    number: "3",
    lead: "You hear back with specifics.",
    body: "You learn what is available and any limits before you start.",
  },
];

export default function AccessSection() {
  return (
    <section
      id="access"
      className="relative overflow-hidden bg-[#0a1030] py-[96px]"
    >
      <Image
        src="/images/product/financial-analytics/access-office-backdrop.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a1030f5] from-[30%] to-[#0a10308c]"
      />

      <Container className="relative">
        <Reveal className="flex flex-col items-start gap-[19.4px]">
          <h2 className="max-w-[640px] text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-4xl lg:text-[44px]">
            Ask for access. We will confirm what is open to you.
          </h2>

          <ol className="flex max-w-[560px] flex-col gap-[20px] pt-[12px]">
            {steps.map((step) => (
              <li key={step.number} className="flex items-start gap-[16px]">
                <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[22px] bg-[#6f5bff] text-[16px] font-bold text-white">
                  {step.number}
                </span>
                <p className="pt-[2px] text-[16px] leading-[24.8px] text-white">
                  <strong className="font-bold">{step.lead}</strong> {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-[14px] pt-[14px]">
            <Link
              href="/request-access"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
            >
              Request Access
            </Link>
            <Link
              href="/sign-in"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Sign In
            </Link>
          </div>

          <p className="max-w-[560px] text-[14.5px] leading-[1.5] text-[#d5d8ec]">
            A request does not grant access by itself. Your workspace, queries
            and saved views are private and never appear on public pages.{" "}
            <Link
              href="/resources/contact-support"
              className="font-semibold text-[#cfc6ff] transition-colors hover:text-white"
            >
              Contact support
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
