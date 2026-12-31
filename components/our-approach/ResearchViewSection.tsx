import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const VIEW_FIELDS = [
  { label: "Question", value: "Did the scope of note A change?" },
  { label: "Covers", value: "Periods 1 and 2" },
  {
    label: "Sources",
    value: "Policy note A, version 1. Clarification B, version 1",
  },
  { label: "How they relate", value: "B updates A" },
  { label: "Assumption", value: "Both use “firm” in the same way" },
  { label: "Still open", value: "What happens between the two periods" },
  { label: "My reading", value: "The scope became wider in period 2" },
];

export default function ResearchViewSection() {
  return (
    <section
      id="research-view"
      className="w-full scroll-mt-20 px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[44px] lg:min-h-[711px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-[64px]">
        <div className="flex flex-col gap-[18px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Write the view
            <br />
            so someone else
            <br />
            can question it.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            A research view is more than a conclusion. It carries the
            <br className="hidden lg:inline" /> question, the sources and the doubts with it.
          </p>
          <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[300px]">
            <Image
              src={`${IMAGE_DIR}/research-view-hands.webp`}
              alt="Hands typing on a white laptop beside notebooks"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="relative mb-[12px]">
          <div
            aria-hidden="true"
            className="absolute top-[12px] -right-[12px] -bottom-[12px] left-[12px] rounded-[6px] bg-[#E4E0F6]"
          />
          <div className="relative flex flex-col gap-[14px] rounded-[6px] bg-white px-[28px] pt-[36px] pb-[36px] shadow-[0px_26px_60px_0px_rgba(23,19,52,0.14),0px_2px_0px_0px_rgba(227,224,242,1)] sm:px-[48px] sm:pt-[44px] sm:pb-[46px]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]">
                Draft view, version 1
              </span>
              <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
                Fictional
              </span>
            </div>

            <dl className="flex flex-col pt-[4px]">
              {VIEW_FIELDS.map((field) => (
                <div
                  key={field.label}
                  className="flex flex-col gap-[2px] border-t border-[#E5E4EA] py-[13px]"
                >
                  <dt className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
                    {field.label}
                  </dt>
                  <dd className="text-[17px] font-semibold leading-[1.55] text-[#171334]">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
              A drawing of the idea. It is not a working screen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
