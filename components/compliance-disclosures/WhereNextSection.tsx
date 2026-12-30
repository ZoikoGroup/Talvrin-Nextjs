import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const NEXT_CARDS = [
  {
    title: "Trust Center →",
    body: "How we work, and what we can show.",
    href: "/trust/trust-center",
    image: `${IMAGE_DIR}/next-trust-center.webp`,
    alt: "Historic brick warehouse canal representing Trust Center",
  },
  {
    title: "Data Rights →",
    body: "What may be viewed, copied and shared.",
    href: "/trust/data-rights",
    image: `${IMAGE_DIR}/next-data-rights.webp`,
    alt: "Aerial ocean island representing data rights boundaries",
  },
  {
    title: "AI Principles →",
    body: "Where AI helps, and where it stops.",
    href: "/trust/ai-principles",
    image: `${IMAGE_DIR}/next-ai-principles.webp`,
    alt: "Researcher illuminated by dual light panels for AI Principles",
  },
  {
    title: "Global Data Governance →",
    body: "How data is handled across borders.",
    href: "/trust/global-data-governance",
    image: `${IMAGE_DIR}/next-governance.webp`,
    alt: "Night city waterfront representing cross-border governance",
  },
];

const QUICK_LINKS = [
  { label: "Privacy →", href: "/trust/privacy" },
  { label: "Security →", href: "/trust/security" },
  { label: "Data Sources →", href: "/trust/data-sources" },
  { label: "Knowledge Base →", href: "/resources/documentation" },
];

export default function WhereNextSection() {
  return (
    <section id="where-next" className="bg-white py-20 lg:py-[96px]">
      <Container>
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Where to go next
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {NEXT_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.04 * idx}>
              <Link href={card.href} className="group block">
                <div className="relative h-[220px] overflow-hidden rounded-[16px] bg-[#171334]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 295px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-4 text-[20px] font-bold leading-[26px] text-[#171334] transition-colors group-hover:text-[#5a43ea]">
                  {card.title}
                </h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-[#46566d]">{card.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} className="mt-7 flex flex-wrap gap-x-8 gap-y-2">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              {item.label}
            </Link>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
