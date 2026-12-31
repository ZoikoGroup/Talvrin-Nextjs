import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const PROBLEMS = [
  {
    problem: (
      <>
        The facts are spread across
        <br className="hidden sm:inline" /> many places.
      </>
    ),
    action: "Keep each fact tied to the source it came from.",
  },
  {
    problem: (
      <>
        Things that were true stop being
        <br className="hidden sm:inline" /> true.
      </>
    ),
    action: (
      <>
        Keep the date and version, and look again
        <br className="hidden sm:inline" /> when they change.
      </>
    ),
  },
  {
    problem: (
      <>
        Short summaries leave out the
        <br className="hidden sm:inline" /> doubts.
      </>
    ),
    action: "Show what conflicts and what is still unknown.",
  },
];

export default function ProblemsSection() {
  return (
    <section className="w-full px-5 sm:px-8 lg:px-[52px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[44px]">
        <div className="grid grid-cols-1 gap-[24px] lg:min-h-[96.78px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-[64px]">
          <h2 className="self-end pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            A tidy summary can
            <br />
            hide a messy truth.
          </h2>
          <p className="self-end text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Three common problems, and what we try to do about
            <br className="hidden lg:inline" /> each. None of this removes uncertainty. It makes it easier
            <br className="hidden lg:inline" /> to see.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[36px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[56px]">
          <div className="relative h-[300px] w-full overflow-hidden rounded-[16px] bg-[#171334] lg:h-[380px]">
            <Image
              src={`${IMAGE_DIR}/problems-forest.webp`}
              alt="Pine forest disappearing into fog"
              fill
              sizes="(max-width: 1024px) 100vw, 395px"
              className="object-cover"
            />
          </div>

          <ul className="flex flex-col pb-[3.97px]">
            {PROBLEMS.map((item, idx) => (
              <li
                key={idx}
                className="grid grid-cols-1 gap-3 border-t border-[#DCDAEA] py-[24px] md:grid-cols-[minmax(0,5fr)_40px_minmax(0,6fr)] md:items-center md:gap-[24px] lg:min-h-[125.34px]"
              >
                <div className="flex flex-col">
                  <p className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
                    The problem
                  </p>
                  <h3 className="text-[21px] font-bold leading-[27.3px] text-[#171334]">
                    {item.problem}
                  </h3>
                </div>
                <span className="flex items-center">
                  <Image
                    src={`${IMAGE_DIR}/problem-arrow.svg`}
                    alt=""
                    width={19}
                    height={11}
                    className="h-[11px] w-[19px]"
                  />
                </span>
                <div className="flex flex-col">
                  <p className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
                    What we do
                  </p>
                  <p className="text-[18px] font-normal leading-[1.5] text-[#171334]">
                    {item.action}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
