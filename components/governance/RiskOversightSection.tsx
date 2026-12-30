import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const OVERSIGHT_CARDS = [
  {
    title: "Privacy →",
    body: "It is about personal information.",
    href: "/trust/privacy",
    image: `${IMAGE_DIR}/oversight-privacy.webp`,
    alt: "Privacy specialist working on a desktop display",
  },
  {
    title: "Security →",
    body: "It is about protection and weak spots.",
    href: "/trust/security",
    image: `${IMAGE_DIR}/oversight-security.webp`,
    alt: "Security engineer monitoring systems",
  },
  {
    title: "Service Status →",
    body: "It is about whether something works right now.",
    href: "/trust/service-status",
    image: `${IMAGE_DIR}/oversight-status.webp`,
    alt: "Operations team reviewing service telemetry",
  },
];

export default function RiskOversightSection() {
  return (
    <section id="risk-oversight" className="bg-[#f6f5fb] py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Different worries, different doors.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              There is no single trust score, because one number would hide which of these you
              should be asking about.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {OVERSIGHT_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.05 * idx}>
              <Link
                href={card.href}
                className="group relative flex min-h-[380px] sm:min-h-[420px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-6 pb-[22px]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
                />
                <div className="relative z-10">
                  <h3 className="text-[25px] sm:text-[27px] font-extrabold leading-[1.4] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-[17px] leading-[1.55] text-[#f0eff9]">{card.body}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[16px] leading-[1.55] text-[#56637a]">
          We do not state uptime, certificates or test results here. None have been confirmed for
          this page.
        </p>
      </Container>
    </section>
  );
}
