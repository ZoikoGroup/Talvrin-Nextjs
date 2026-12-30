import Image from "next/image";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";
import Container from "@/components/ui/Container";
import { Badge, SectionIntro } from "@/components/central-bank-research/shared";
import {
  guides,
  guideTypes,
  IMAGE_DIR,
  topics,
  type GuideType,
  type Topic,
} from "./data";

const labelClass =
  "mb-[7px] block text-[14.5px] font-semibold leading-[1.4] text-[#46566d]";
const fieldClass =
  "h-[50px] w-full rounded-[8px] border border-[#c4c2d6] bg-white px-[14px] text-[16px] text-[#171334] placeholder:text-[#6b7280] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5a43ea]";

export default function BrowseSection({
  query,
  type,
  topic,
  onQueryChange,
  onTypeChange,
  onTopicChange,
  onClear,
}: {
  query: string;
  type: GuideType | null;
  topic: Topic | null;
  onQueryChange: (query: string) => void;
  onTypeChange: (type: GuideType | null) => void;
  onTopicChange: (topic: Topic | null) => void;
  onClear: () => void;
}) {
  const needle = query.trim().toLowerCase();
  const visible = guides.filter(
    (guide) =>
      (!type || guide.type === type) &&
      (!topic || guide.topic === topic) &&
      `${guide.title} ${guide.summary} ${guide.topic} ${guide.type}`
        .toLowerCase()
        .includes(needle),
  );

  return (
    <section
      id="guides"
      className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
    >
      <Container>
        <SectionIntro title="Browse the guides.">
          Task guides tell you how. Concepts tell you what something means.
          References are for looking things up. Troubleshooting is for when it
          goes wrong.
        </SectionIntro>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-10 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <label htmlFor="kb-search" className={labelClass}>
              Search titles
            </label>
            <input
              id="kb-search"
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Try source"
              className={fieldClass}
            />

            <div role="group" aria-labelledby="kb-type-label">
              <p
                id="kb-type-label"
                className="mb-[5px] mt-[26px] text-[16px] font-semibold leading-[25px] text-[#171334]"
              >
                Type of guide
              </p>
              {[null, ...guideTypes].map((item) => {
                const isActive = item === type;
                return (
                  <button
                    key={item ?? "all"}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onTypeChange(item)}
                    className={clsx(
                      "block min-h-[44px] w-full cursor-pointer rounded-[8px] px-[12px] text-left text-[16px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#5a43ea]",
                      isActive
                        ? "bg-[#e2ddfb] font-semibold text-[#3f2cbf]"
                        : "text-[#171334] hover:bg-[#ebe9f7]",
                    )}
                  >
                    {item ?? "All types"}
                  </button>
                );
              })}
            </div>

            <label htmlFor="kb-topic" className={`${labelClass} mt-[22px]`}>
              Topic
            </label>
            <div className="relative">
              <select
                id="kb-topic"
                value={topic ?? ""}
                onChange={(event) =>
                  onTopicChange((event.target.value || null) as Topic | null)
                }
                className={`${fieldClass} cursor-pointer appearance-none pr-[44px]`}
              >
                <option value="">All topics</option>
                {topics.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={2.2}
                className="pointer-events-none absolute right-[12px] top-[16px] size-[18px] text-[#5a43ea]"
              />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-[10px]">
              <p
                aria-live="polite"
                className="text-[18px] font-semibold leading-[28px] text-[#171334]"
              >
                {visible.length} {visible.length === 1 ? "guide" : "guides"}
              </p>
              <Badge>Sample guides</Badge>
            </div>

            {visible.length > 0 ? (
              <ul>
                {visible.map((guide) => (
                  <li
                    key={guide.title}
                    className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-x-4 gap-y-2 border-t border-[#dcdaea] py-[20px] sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-x-[24px] md:grid-cols-[150px_minmax(0,1fr)_130px]"
                  >
                    <div className="relative h-[84px] overflow-hidden rounded-[10px] sm:h-[104px]">
                      <Image
                        src={`${IMAGE_DIR}/${guide.image}.webp`}
                        alt=""
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[14.5px] leading-[22px] text-[#56637a]">
                        {guide.type}, {guide.topic}
                      </p>
                      <h3 className="mt-[3px] text-[20px] font-semibold leading-[28px] text-[#171334]">
                        {guide.title}
                      </h3>
                      <p className="mt-[2px] text-[16px] leading-[25px] text-[#56637a]">
                        {guide.summary}
                      </p>
                    </div>
                    <p className="col-start-2 text-[14.5px] leading-[22px] text-[#56637a] md:col-start-auto">
                      Reviewed <br className="hidden md:block" />
                      {guide.reviewed}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-[16px] bg-white p-[32px] text-[17px] leading-[27px] text-[#46566d]">
                <p>
                  {topic === "Workspace and access"
                    ? "There are no guides on workspace and access yet. These features have not been confirmed."
                    : "No guide matches what you chose."}
                </p>
                <button
                  type="button"
                  onClick={onClear}
                  className="mt-[8px] cursor-pointer font-semibold text-[#5a43ea] hover:underline"
                >
                  Show all guides
                </button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
