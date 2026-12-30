import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

export default function ConflictsSection() {
  return (
    <section id="conflicts" className="bg-white py-20 lg:py-[96px]">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[64px]">
        <Reveal>
          <div className="relative h-[400px] sm:h-[480px] lg:h-[520px] overflow-hidden rounded-[16px] bg-[#171334]">
            <Image
              src={`${IMAGE_DIR}/conflicts-reader.webp`}
              alt="Researcher reading printed binders at an office desk"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Conflicts of interest:
            <br />
            what we can say today.
          </h2>
          <p className="mt-[18px] max-w-[640px] text-[18px] leading-[1.5] text-[#46566d] sm:text-[19px]">
            Financial interests can shape research, even when nobody intends it. Readers should be
            told about them.
          </p>

          <div className="mt-5 rounded-[16px] bg-[#fff6e1] px-8 pb-7 pt-8">
            <h3 className="text-[22px] font-bold leading-[1.3] text-[#171334]">
              No approved record yet
            </h3>
            <p className="mt-2 text-[18px] leading-[1.5] text-[#171334]">
              There is no approved conflicts statement to show here.{" "}
              <strong className="font-bold">
                That is not the same as saying there are none.
              </strong>
            </p>
          </div>

          <p className="mt-5 text-[16px] leading-[1.55] text-[#46566d]">
            A complete statement would name the interest, who holds it, which research it touches
            and what was done about it.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
