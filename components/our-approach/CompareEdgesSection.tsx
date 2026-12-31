import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const COMPARISON_ROWS = [
  {
    detail: "Published",
    noteA: "Day 1",
    noteB: "Day 40",
    takeaway: "B came later, but later does not always mean better.",
  },
  {
    detail: "Applies to",
    noteA: "Period 1",
    noteB: "Period 2",
    takeaway: "They describe different times. Both can be right.",
  },
  {
    detail: "Unit",
    noteA: "Number of firms",
    noteB: "Number of firms",
    takeaway: "Same unit, so the two can be compared.",
  },
  {
    detail: "Jurisdiction",
    noteA: "Not stated",
    noteB: "Not stated",
    takeaway: "Unknown. Do not assume.",
  },
  {
    detail: "Version",
    noteA: "1",
    noteB: "1, may be revised",
    takeaway: "Check again before you rely on B.",
  },
];

export default function CompareEdgesSection() {
  return (
    <section className="w-full px-5 pt-[72px] pb-[72px] sm:px-8 lg:px-[48px] lg:pt-[96px] lg:pb-[96px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[8px]">
        <div className="grid grid-cols-1 gap-[16px] pb-[36px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            Read the edges before the middle.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            Two notes from the same office. They look alike until you
            <br className="hidden lg:inline" /> line up their dates and scope.
          </p>
        </div>

        <div className="relative h-[220px] w-full overflow-hidden rounded-[16px] bg-[#171334] sm:h-[300px]">
          <Image
            src={`${IMAGE_DIR}/edges-shoreline.webp`}
            alt="Rocky shoreline at dusk where the land meets the sea"
            fill
            sizes="(max-width: 1280px) 100vw, 1240px"
            className="object-cover"
          />
        </div>

        <div className="flex justify-end pt-[26px]">
          <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
            Fictional sources
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[14.3%] px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637A]">
                  Detail
                </th>
                <th className="w-[17.8%] px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637A]">
                  Policy note A
                </th>
                <th className="w-[19%] px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637A]">
                  Clarification B
                </th>
                <th className="w-[48.9%] px-[14px] py-[13px] text-[14px] font-semibold leading-[1.55] text-[#56637A]">
                  What to take from it
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.detail} className="border-t border-[#E5E4EA]">
                  <th
                    scope="row"
                    className="px-[14px] pt-[12px] pb-[13px] text-[15px] font-semibold leading-[1.55] text-[#171334]"
                  >
                    {row.detail}
                  </th>
                  <td className="px-[14px] pt-[12px] pb-[13px] text-[15px] font-normal leading-[1.55] text-[#171334]">
                    {row.noteA}
                  </td>
                  <td className="px-[14px] pt-[12px] pb-[13px] text-[15px] font-normal leading-[1.55] text-[#171334]">
                    {row.noteB}
                  </td>
                  <td className="px-[14px] pt-[12px] pb-[13px] text-[15px] font-normal leading-[1.55] text-[#171334]">
                    {row.takeaway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
