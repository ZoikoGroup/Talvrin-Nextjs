import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const CARDS = [
  {
    title: "Privacy",
    description:
      "What personal information is used, for what reason, for how long and what you can ask for.",
    cta: "Go to Privacy →",
    href: "/trust/privacy",
    image: `${IMAGE_DIR}/card-privacy.webp`,
    alt: "Person reading privacy controls on a mobile device",
  },
  {
    title: "Security",
    description: "How systems and accounts are protected, and how to report a weakness.",
    cta: "Go to Security →",
    href: "/trust/security",
    image: `${IMAGE_DIR}/card-security.webp`,
    alt: "Interior wooden study representing security stewardship",
  },
];

export default function PrivacySecuritySection() {
  return (
    <section id="privacy-security" className="bg-white py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Privacy and security
              <br />
              are two questions.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              One is about what is collected and why. The other is about how it is protected.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.06 * idx}>
              <Link
                href={card.href}
                className="group relative flex min-h-[420px] sm:min-h-[460px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-8 pb-8 pt-24 sm:px-[38px]"
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 608px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
                />
                <div className="relative z-10 max-w-[460px]">
                  <h3 className="text-[28px] sm:text-[30px] font-bold leading-[1.3] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[17px] sm:text-[18px] leading-[1.55] text-white">
                    {card.description}
                  </p>
                  <p className="mt-4 text-[16px] font-semibold leading-[1.55] text-white transition-transform duration-200 group-hover:translate-x-1">
                    {card.cta}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-[16px] leading-[1.55] text-[#56637a]">
          This page does not show certificates or badges. A claim like that belongs beside its
          evidence, on the Security page.
        </p>
      </Container>
    </section>
  );
}
