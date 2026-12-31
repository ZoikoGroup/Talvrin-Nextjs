import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const STATUS_ITEMS = [
  {
    icon: `${IMAGE_DIR}/status-guides.svg`,
    title: "Concepts and guides",
    desc: "The explanations on this page.",
    chip: "You can read them now",
    chipClass: "bg-[#DDF5E5] text-[#13602F]",
  },
  {
    icon: `${IMAGE_DIR}/status-api.svg`,
    title: "Public API",
    desc: "A way for software to ask Talvrin for information.",
    chip: "Not released",
    chipClass:
      "bg-white text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]",
  },
  {
    icon: `${IMAGE_DIR}/status-libraries.svg`,
    title: "Libraries",
    desc: "Ready-made code for languages such as Python or JavaScript.",
    chip: "Not released",
    chipClass:
      "bg-white text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]",
  },
  {
    icon: `${IMAGE_DIR}/status-changes.svg`,
    title: "Change notices",
    desc: "Messages sent to your software when a source changes.",
    chip: "Not released",
    chipClass:
      "bg-white text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]",
  },
  {
    icon: `${IMAGE_DIR}/status-sandbox.svg`,
    title: "Test environment",
    desc: "A safe place to practice with made-up data.",
    chip: "Not released",
    chipClass:
      "bg-white text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]",
  },
  {
    icon: `${IMAGE_DIR}/status-export.svg`,
    title: "Data export",
    desc: "Files you could download and reuse.",
    chip: "Not yet confirmed",
    chipClass: "bg-[#FFF0D2] text-[#7A4B00]",
  },
];

export default function StatusSection() {
  return (
    <section
      id="status"
      className="w-full scroll-mt-20 bg-white px-5 sm:px-8 lg:px-[52px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[40px]">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-[64px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#171334] sm:text-[40px] lg:text-[44px]">
            What exists today,
            <br />
            and what does not.
          </h2>
          <p className="text-[19px] font-normal leading-[1.5] text-[#46566D]">
            We would rather show you an honest “not yet” than an
            <br className="hidden lg:inline" /> example that breaks when you try it.
          </p>
        </div>

        <ul className="flex flex-col border-b border-[#DCDAEA] pt-[4px]">
          {STATUS_ITEMS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-3 border-t border-[#DCDAEA] py-[20px] sm:flex-row sm:items-center sm:gap-[20px]"
            >
              <Image
                src={item.icon}
                alt=""
                width={32}
                height={32}
                className="h-[32px] w-[32px] shrink-0"
              />
              <h3 className="w-full shrink-0 text-[20px] font-bold leading-[26px] text-[#171334] sm:w-[220px]">
                {item.title}
              </h3>
              <p className="flex-1 text-[16px] font-normal leading-[24.8px] text-[#46566D]">
                {item.desc}
              </p>
              <div className="shrink-0">
                <span
                  className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${item.chipClass}`}
                >
                  {item.chip}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-1 overflow-hidden rounded-[16px] bg-[#F6F5FB] lg:min-h-[280px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col justify-center gap-[9.4px] px-[28px] py-[36px] sm:px-[44px]">
            <h3 className="text-[24px] font-bold leading-[1.2] text-[#171334] sm:text-[27px] sm:leading-[32.39px]">
              So what can I use this page for?
            </h3>
            <p className="text-[18px] font-normal leading-[27.89px] text-[#46566D]">
              For planning. You can learn the words, try the ideas on your own data and
              <br className="hidden lg:inline" /> decide which questions to ask before you build anything. We give no release
              <br className="hidden lg:inline" /> date, because none has been approved.
            </p>
          </div>
          <div className="relative h-[240px] w-full bg-[#171334] lg:h-full lg:min-h-[280px]">
            <Image
              src={`${IMAGE_DIR}/planning-card.webp`}
              alt="Planning workspace overview"
              fill
              sizes="(max-width: 1024px) 100vw, 517px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
