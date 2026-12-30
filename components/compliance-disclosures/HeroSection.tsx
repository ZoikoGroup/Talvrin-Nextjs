import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const HERO_SUMMARY_CARDS = [
  {
    title: "What this page does",
    body: "Explains key statements in plain language, in one place.",
  },
  {
    title: "What it does not do",
    body: "Replace a contract, a notice or legal advice.",
  },
  {
    title: "What governs",
    body: "The full legal document. If the two differ, the document counts.",
  },
];

export default function HeroSection() {
  return (
    <section id="hero" className="bg-[#f6f5fb] pb-[72px] pt-[26px]">
      <Container className="pt-[26px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
          <div>
            <Reveal>
              <p className="text-[16px] font-semibold tracking-[0.64px] text-[#5a43ea]">
                TRUST / COMPLIANCE DISCLOSURES
              </p>
              <div className="mt-3 h-[5px] w-[76px] bg-[#6f5bff]" />
            </Reveal>

            <Reveal delay={0.08} className="mt-5">
              <h1 className="text-[40px] font-bold leading-[1.05] tracking-[-1.28px] text-[#171334] sm:text-[50px] lg:text-[58px] lg:leading-[60.89px]">
                Understand Talvrin’s disclosures and their scope.
              </h1>
            </Reveal>

            <Reveal delay={0.14} className="mt-5 max-w-[640px]">
              <p className="text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
                Find approved statements about research boundaries, market information, AI
                assistance and governance, with links to governing notices.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#questions"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea]"
              >
                Browse disclosures
              </a>
              <Link
                href="/company/legal"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-[#b9bfd0] bg-white px-[26px] text-[17px] font-semibold text-[#171334] transition-colors hover:border-[#8e96ad]"
              >
                Legal &amp; Policies
              </Link>
            </Reveal>

            <Reveal delay={0.25} className="mt-3.5">
              <p className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
                For research purposes only. Not investment advice.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative h-[360px] sm:h-[440px] lg:h-[500px] overflow-hidden rounded-[16px] bg-[#171334]">
              <Image
                src={`${IMAGE_DIR}/hero-compliance.webp`}
                alt="Analyst working on compliance research at a sunlit desk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 686px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="mt-8 grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {HERO_SUMMARY_CARDS.map((card) => (
            <div key={card.title} className="rounded-[16px] bg-white px-7 pb-7 pt-[26px]">
              <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">{card.title}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.55] text-[#46566d]">{card.body}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.22} className="mt-5 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
            Draft wording
          </span>
          <p className="text-[16px] leading-[1.55] text-[#171334]">
            The statements on this page are awaiting legal approval.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
