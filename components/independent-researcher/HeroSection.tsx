import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

interface StepTile {
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const HERO_TILES: StepTile[] = [
  {
    title: "1. The question",
    caption: "Are rents still rising?",
    image: `${IMAGE_DIR}/hero-question.webp`,
    alt: "Open laptop, notebook, and coffee cup seen from above",
  },
  {
    title: "2. The source",
    caption: "Official rent index",
    image: `${IMAGE_DIR}/hero-source.webp`,
    alt: "Desk lamp illuminating a laptop in a quiet study space",
  },
  {
    title: "4. The limit",
    caption: "Cities only. Rural areas are not covered.",
    image: `${IMAGE_DIR}/hero-limit.webp`,
    alt: "Independent researcher reviewing figures on a laptop",
  },
  {
    title: "3. The evidence",
    caption: "Table 3, published Jan 15, 2026",
    image: `${IMAGE_DIR}/hero-evidence.webp`,
    alt: "Hands working on a laptop beside a warm drink",
  },
];

function TileCard({ tile }: { tile: StepTile }) {
  return (
    <div className="relative h-[220px] sm:h-[245px] overflow-hidden rounded-[16px] bg-[#211c48]">
      <Image
        src={tile.image}
        alt={tile.alt}
        fill
        sizes="(max-width: 1024px) 50vw, 300px"
        className="object-cover"
      />
      <div className="absolute inset-x-3 bottom-3 rounded-[10px] bg-white px-[14px] py-[11px] shadow-[0_12px_28px_rgba(12,18,40,0.3)]">
        <p className="text-[14.5px] font-bold leading-[1.3] text-[#171334]">{tile.title}</p>
        <p className="mt-0.5 text-[13.5px] leading-[1.45] text-[#46566d]">{tile.caption}</p>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-[#171334] py-20 lg:py-[112px]"
      style={{
        backgroundImage:
          "radial-gradient(640px 440px at 14% 12%, rgba(90, 67, 234, 0.2), rgba(90, 67, 234, 0) 65%), radial-gradient(480px 360px at 88% 88%, rgba(255, 190, 59, 0.08), rgba(255, 190, 59, 0) 60%)",
      }}
    >
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-[64px]">
        <div>
          <Reveal>
            <p className="text-[13px] font-bold uppercase tracking-[1.56px] text-[#ffd27d]">
              Solutions / Independent Researchers
            </p>
            <div className="mt-4 h-[3px] w-[42px] rounded-full bg-[#6d59ff]" />
          </Reveal>

          <Reveal delay={0.08} className="mt-[22px]">
            <h1 className="text-[38px] font-bold leading-[1.06] tracking-[-1.12px] text-white sm:text-[48px] lg:text-[56px]">
              Research independently.
              <br />
              Follow the evidence.
            </h1>
          </Reveal>

          <Reveal delay={0.14} className="mt-5 max-w-[540px]">
            <p className="text-[18px] leading-[1.5] text-[#c4c8e2] sm:text-[19px]">
              Explore a structured approach to finding, evaluating and comparing market research,
              with transparent sources, dates and limitations.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#workflow"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] bg-[#5a43ea] px-[26px] py-[13px] text-[15.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#6d59ff]"
            >
              See how research works
            </a>
            <Link
              href="/trust/evidence-standards"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-white/25 px-[22px] py-[13px] text-[15.5px] font-semibold text-white transition-colors duration-200 hover:border-white/55 hover:bg-white/5"
            >
              Explore source verification
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HERO_TILES.map((tile) => (
              <TileCard key={tile.title} tile={tile} />
            ))}

            {/* Clockwise Amber Connector Badges (1->2, 2->3, 3->4) matching Figma geometry */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[24.5%] z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#171334] bg-[#ffbe3b] size-[38px] shadow-[0_6px_16px_rgba(12,18,40,0.45)] sm:flex"
            >
              <Image
                src={`${IMAGE_DIR}/arrow-right.svg`}
                alt=""
                width={22}
                height={22}
                className="size-[22px]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[75.5%] top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#171334] bg-[#ffbe3b] size-[38px] shadow-[0_6px_16px_rgba(12,18,40,0.45)] sm:flex"
            >
              <Image
                src={`${IMAGE_DIR}/arrow-down.svg`}
                alt=""
                width={22}
                height={22}
                className="size-[22px]"
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[24.5%] left-1/2 z-10 hidden -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border-4 border-[#171334] bg-[#ffbe3b] size-[38px] shadow-[0_6px_16px_rgba(12,18,40,0.45)] sm:flex"
            >
              <Image
                src={`${IMAGE_DIR}/arrow-left.svg`}
                alt=""
                width={22}
                height={22}
                className="size-[22px]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
