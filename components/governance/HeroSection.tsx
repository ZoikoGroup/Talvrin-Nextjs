import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const HERO_PILLARS = [
  { title: "Responsibility", body: "Someone answers for it" },
  { title: "Evidence", body: "There is a reason to say it" },
  { title: "Review", body: "A second person has looked" },
  { title: "Transparency", body: "You can see it, and question it" },
];

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-[#0c0a08] pb-10 pt-[26px]">
      <Image
        src={`${IMAGE_DIR}/hero-governance.webp`}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(10, 9, 14, 0.62) 0%, rgba(10, 9, 14, 0.50) 45%, rgba(10, 9, 14, 0.12) 68%, rgba(10, 9, 14, 0.82) 95%)",
        }}
      />

      <Container className="relative z-10 pt-[26px]">
        <div className="grid grid-cols-1 items-end gap-8 pb-16 pt-9 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[72px] lg:pb-[150px]">
          <div>
            <Reveal>
              <p className="text-[16px] font-semibold tracking-[0.64px] text-[#f5b83d]">
                COMPANY / GOVERNANCE
              </p>
              <div className="mt-3 h-[5px] w-[76px] bg-[#6f5bff]" />
            </Reveal>

            <Reveal delay={0.08} className="mt-5">
              <h1 className="text-[42px] font-bold leading-[1.05] tracking-[-1.58px] text-white sm:text-[56px] lg:text-[72px] lg:leading-[75.59px]">
                Governance
                <br />
                that makes
                <br />
                responsibility clear.
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="flex flex-col gap-6">
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-white sm:text-[19px]">
              Our approach to governance is designed to connect organizational responsibility,
              evidence, review and public transparency.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a
                href="#accountability"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
              >
                Explore responsibilities
              </a>
              <Link
                href="/trust/trust-center"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Visit Trust Center
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18}>
          <ol className="grid grid-cols-1 divide-y divide-white/25 overflow-hidden rounded-[16px] border border-white/25 bg-[#0a1030b8] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
            {HERO_PILLARS.map((pillar) => (
              <li key={pillar.title} className="px-6 py-5">
                <p className="text-[18px] font-bold leading-[1.55] text-white">{pillar.title}</p>
                <p className="mt-1 text-[14.5px] leading-[1.5] text-[#eceaf4]">{pillar.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <p className="mt-4 text-[14.5px] leading-[1.5] text-white">
          Research and intelligence only. No trade execution or investment recommendations.
        </p>
      </Container>
    </section>
  );
}
