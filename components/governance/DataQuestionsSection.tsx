import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const DATA_CARDS = [
  {
    title: "May we use it?",
    body: "The source’s owner decides who may view, export, share or use it with AI.",
    cta: "Data Rights →",
    href: "/trust/data-rights",
    image: `${IMAGE_DIR}/data-use.webp`,
    alt: "Researcher working at a keyboard with source documents",
  },
  {
    title: "Whose rules apply?",
    body: "That depends on the place, the source and the person. We do not assume.",
    cta: "Global Data Governance →",
    href: "/trust/global-data-governance",
    image: `${IMAGE_DIR}/data-rules.webp`,
    alt: "Analyst reviewing jurisdictional requirements at dual monitors",
  },
  {
    title: "Is it really covered?",
    body: "Only if the market and the source have been released. A design is not proof.",
    cta: "Market Coverage →",
    href: "/markets/market-coverage",
    image: `${IMAGE_DIR}/data-coverage.webp`,
    alt: "Specialist checking coverage tables at a workstation",
  },
];

export default function DataQuestionsSection() {
  return (
    <section className="bg-white pb-20 pt-6 lg:pb-[96px] lg:pt-0">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Three questions about data.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              A market-data license and a privacy rule are different things. So are owning a map
              and having been to the country.
            </p>
          </Reveal>
        </div>

        <ul className="mt-11 grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {DATA_CARDS.map((card, idx) => (
            <Reveal key={card.title} delay={0.05 * idx}>
              <li className="flex h-full flex-col overflow-hidden rounded-[16px] bg-white shadow-[0_8px_28px_rgba(23,19,52,0.08)]">
                <div className="relative h-[220px] w-full bg-[#171334]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-[22px] pb-[22px] pt-5">
                  <h3 className="text-[23px] font-bold leading-[1.25] text-[#171334]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.55] text-[#46566d]">{card.body}</p>
                  <div className="mt-auto pt-4">
                    <Link
                      href={card.href}
                      className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                    >
                      {card.cta}
                    </Link>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
