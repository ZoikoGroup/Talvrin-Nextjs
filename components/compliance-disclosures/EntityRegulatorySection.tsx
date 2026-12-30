import Image from "next/image";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const ENTITY_ROWS = [
  {
    name: "Talvrin",
    whatItIs: "A trading name and research brand",
    status: "Not a separate company",
  },
  {
    name: "Zoiko Markets",
    whatItIs: "The company that uses the Talvrin name",
    status: "Not established on this page",
  },
  {
    name: "Zoiko Financial Group",
    whatItIs: "The group Zoiko Markets belongs to",
    status: "Not established on this page",
  },
];

export default function EntityRegulatorySection() {
  return (
    <section
      id="entity-regulatory"
      className="relative overflow-hidden bg-[#14171b] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/entity-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0a0c1eeb] from-[30%] to-[#0a0c1e9e]"
      />

      <Container className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
        <Reveal>
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Who is behind Talvrin?
          </h2>
          <p className="mt-[18px] max-w-[460px] text-[18px] leading-[1.5] text-[#d5d8ec] sm:text-[19px]">
            A brand is not a company, and an office is not a license. This table keeps them
            separate.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[16px] bg-white px-6 pb-6 pt-3 shadow-[0_20px_48px_rgba(10,12,30,0.45)]">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                      Name
                    </th>
                    <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                      What it is
                    </th>
                    <th className="px-3.5 py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637a]">
                      Regulatory status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {ENTITY_ROWS.map((row) => (
                    <tr key={row.name} className="border-t border-[#e5e4ea]">
                      <th className="px-3.5 py-[13px] align-top text-[15px] font-semibold leading-[1.55] text-[#171334]">
                        {row.name}
                      </th>
                      <td className="px-3.5 py-[13px] align-top text-[15px] leading-[1.55] text-[#171334]">
                        {row.whatItIs}
                      </td>
                      <td className="px-3.5 py-[13px] align-top text-[15px] leading-[1.55] text-[#171334]">
                        {row.status}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-4 px-3.5 text-[16px] leading-[1.55] text-[#56637a]">
              “Not established on this page” does not mean “regulated” or “not regulated”. It means
              this page makes no claim. Registered names and numbers are still to be confirmed.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
