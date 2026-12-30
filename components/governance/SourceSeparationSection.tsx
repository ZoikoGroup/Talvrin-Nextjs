import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function SourceSeparationSection() {
  return (
    <section className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            What the source
            <br />
            says. What we say.
          </h2>
          <p className="mt-4 text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            Research governance starts by keeping these two apart, and by keeping sources that
            disagree with us.
          </p>

          <div className="mt-6 flex flex-col gap-3.5">
            <div className="rounded-[14px] bg-[#eaf8f0] px-7 py-6">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-[7px] bg-[#ddf5e5] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#13602f]">
                  Source
                </span>
                <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                  Fictional
                </span>
              </div>
              <p className="mt-2.5 text-[19px] font-semibold leading-[1.45] text-[#171334]">
                “Reports are due within 30 days.”
              </p>
              <p className="mt-1 text-[14.5px] leading-[1.5] text-[#56637a]">
                Example Office, guide 3, version 2, page 5
              </p>
            </div>

            <div className="rounded-[14px] bg-[#efecff] px-7 py-6">
              <div>
                <span className="inline-flex items-center rounded-[7px] bg-[#e7e2ff] px-[11px] py-1 text-[14px] font-semibold leading-[1.4] text-[#3f2cbf]">
                  Our interpretation
                </span>
              </div>
              <p className="mt-2.5 text-[19px] font-semibold leading-[1.45] text-[#171334]">
                Firms have about a month. The guide does not say if weekends count.
              </p>
              <p className="mt-1 text-[14.5px] leading-[1.5] text-[#56637a]">
                Written by a person. The open point is kept in view.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
            <Link
              href="/how-talvrin-works"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              Our Approach →
            </Link>
            <Link
              href="/trust/evidence-standards"
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
            >
              Evidence Standards →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/source-vs-interpretation.webp`}
              alt="Research specialist verifying a cited regulatory document at a desk"
              fill
              sizes="(max-width: 1024px) 100vw, 686px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
