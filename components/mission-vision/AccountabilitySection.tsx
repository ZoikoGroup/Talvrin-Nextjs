import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const RECORD_ROWS = [
  { label: "Status", value: "Draft, not yet approved" },
  { label: "Version", value: "[Confirm]" },
  { label: "Responsible role", value: "[Confirm]" },
  { label: "Last reviewed", value: "[Confirm]" },
];

export default function AccountabilitySection() {
  return (
    <section
      id="accountability"
      className="w-full scroll-mt-20 bg-[#F6F5FB] px-5 py-[72px] sm:px-8 lg:px-[100px] lg:py-[96px]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 overflow-hidden rounded-[16px] bg-white lg:min-h-[499.28px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div className="flex flex-col justify-center gap-[18px] px-[28px] py-[40px] sm:px-[56px] sm:py-[51.6px]">
          <h2 className="pb-[0.59px] text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Words like these
            <br />
            should have an owner.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Our mission, vision and principles will each have an approved version, a
            <br className="hidden lg:inline" /> responsible role and a date. If the meaning changes, this page changes
            <br className="hidden lg:inline" /> with it.
          </p>

          <dl className="flex flex-col pt-[6px]">
            {RECORD_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex flex-col gap-1 border-t border-[#E8E7F1] py-[10px] sm:flex-row sm:gap-[14px]"
              >
                <dt className="w-[148px] shrink-0 text-[15px] font-normal leading-[1.45] text-[#56637A]">
                  {row.label}
                </dt>
                <dd className="text-[15px] font-semibold leading-[1.45] text-[#171334]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[300px] w-full bg-[#171334] sm:h-[380px] lg:h-full lg:min-h-[499.28px]">
          <Image
            src={`${IMAGE_DIR}/accountability-pencils.webp`}
            alt="Two pencils on a plain yellow surface"
            fill
            sizes="(max-width: 1024px) 100vw, 517px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
