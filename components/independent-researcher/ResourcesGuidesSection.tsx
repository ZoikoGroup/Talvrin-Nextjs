import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function ResourcesGuidesSection() {
  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-[64px]">
          <Reveal>
            <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
              Get better at reading sources.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
              Short guides for the skills behind good research, whether you are new to it or need a
              refresher.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Large left guide card spanning 2 rows on desktop */}
          <Link
            href="/resources/documentation"
            className="group relative flex min-h-[320px] lg:min-h-[564px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-7 py-[26px]"
          >
            <Image
              src={`${IMAGE_DIR}/guide-source-literacy.webp`}
              alt="Books stacked beside a coffee cup in a bright room"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
            />
            <div className="relative z-10 max-w-[480px]">
              <h3 className="text-[24px] sm:text-[25px] font-bold leading-[1.3] text-white">
                Source literacy →
              </h3>
              <p className="mt-1 text-[16px] leading-[1.55] text-[#e3e2f3]">
                Tell a primary document from a report, and a report from an opinion.
              </p>
            </div>
          </Link>

          <div className="grid grid-cols-1 gap-6">
            <Link
              href="/research/talvrin-methodology"
              className="group relative flex min-h-[270px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-7 py-[26px]"
            >
              <Image
                src={`${IMAGE_DIR}/guide-methodology.webp`}
                alt="Desk workspace with notebook, glasses, and coffee"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
              />
              <div className="relative z-10 max-w-[480px]">
                <h3 className="text-[24px] sm:text-[25px] font-bold leading-[1.3] text-white">
                  Research methodology →
                </h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-[#e3e2f3]">
                  How questions, sources and limits are handled.
                </p>
              </div>
            </Link>

            <Link
              href="/resources/getting-started"
              className="group relative flex min-h-[270px] flex-col justify-end overflow-hidden rounded-[16px] bg-[#171334] px-7 py-[26px]"
            >
              <Image
                src={`${IMAGE_DIR}/guide-getting-started.webp`}
                alt="Researcher sitting with a laptop and open notebook"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0a103000] from-[42%] via-[#0a1030a8] via-[70%] to-[#0a1030eb]"
              />
              <div className="relative z-10 max-w-[480px]">
                <h3 className="text-[24px] sm:text-[25px] font-bold leading-[1.3] text-white">
                  Getting started →
                </h3>
                <p className="mt-1 text-[16px] leading-[1.55] text-[#e3e2f3]">
                  A first path through the site for new researchers.
                </p>
              </div>
            </Link>
          </div>
        </Reveal>

        <Reveal
          delay={0.14}
          className="mt-6 grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#171334] lg:grid-cols-2"
        >
          <div id="developers" className="flex flex-col justify-center px-8 py-10 sm:px-11 sm:py-12">
            <div>
              <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0_0_0_1.5px_#97a1b5]">
                Not yet confirmed
              </span>
            </div>
            <h3 className="mt-4 text-[26px] sm:text-[28px] font-bold leading-[1.3] text-white">
              Prefer to work in code?
            </h3>
            <p className="mt-2.5 max-w-[540px] text-[17px] sm:text-[18px] leading-[1.55] text-[#d5d8ec]">
              Public technical documentation has not been confirmed. When it is approved, the link
              will appear here. Until then, please do not plan around an API or a data export.
            </p>
          </div>

          <div className="relative min-h-[260px] lg:min-h-[300px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/developers-code.webp`}
              alt="Code displayed on a dark monitor screen"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
