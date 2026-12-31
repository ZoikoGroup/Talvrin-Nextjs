import Image from "next/image";
import Link from "next/link";
import { IMAGE_DIR } from "./shared";

export default function ClosingCtaSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#171334] px-5 pt-[1px] sm:px-8 lg:px-[52px]">
      <Image
        src={`${IMAGE_DIR}/endc-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(10, 16, 48, 0.88) 25%, rgba(10, 16, 48, 0.3) 80%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1240px] flex-col gap-[18px] py-[88px] lg:pt-[122.8px] lg:pb-[124.01px]">
        <h2 className="max-w-[640px] text-[40px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px] lg:leading-[61.59px]">
          Take one claim and
          <br />
          follow it uphill.
        </h2>
        <p className="max-w-[520px] text-[19px] font-normal leading-[1.5] text-white">
          The seven steps work on paper too. Try them on something
          <br className="hidden sm:inline" /> you read this week.
        </p>

        <div className="flex flex-wrap items-stretch gap-[14px] pt-[12px]">
          <Link
            href="/connect/request-access"
            className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6F5BFF] px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-[#5A43EA]"
          >
            Request Access
          </Link>
          <Link
            href="#research-model"
            className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white bg-transparent px-[26px] text-center text-[17px] font-semibold leading-[1.55] text-white transition-colors hover:bg-white/10"
          >
            See the seven steps
          </Link>
        </div>

        <p className="text-[14.5px] font-normal leading-[1.5] text-white">
          Requests are reviewed. Sending one does not guarantee access.
        </p>
      </div>
    </section>
  );
}
