import Image from "next/image";
import { IMAGE_DIR } from "./shared";

const LAYERS = [
  {
    chip: "Source",
    chipClass: "bg-[#DDF5E5] text-[#13602F]",
    caption: "The Example Policy Office",
    quote: "“This note applies to firms with more than 250 employees.”",
  },
  {
    chip: "Structured",
    chipClass: "bg-[#E7E2FF] text-[#3F2CBF]",
    caption: "The same fact, put in a table",
    quote: "Applies to: firms. Size: over 250.",
  },
  {
    chip: "Talvrin analysis",
    chipClass: "bg-[#E7E2FF] text-[#3F2CBF]",
    caption: "Our reading",
    quote: "Smaller firms are outside this note.",
  },
  {
    chip: "AI-assisted",
    chipClass: "bg-[#FFF0D2] text-[#7A4B00]",
    caption: "Written with a tool. Check it.",
    quote: "The rule is aimed at large companies.",
  },
  {
    chip: "Your notes",
    chipClass:
      "bg-white text-[#3C4A60] shadow-[inset_0px_0px_0px_1.5px_rgba(151,161,181,1)]",
    caption: "Only you can write this",
    quote: "Does this include part-time staff? Look it up.",
  },
];

export default function InterpretationSection() {
  return (
    <section
      id="interpretation"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[#06161C] px-5 py-[72px] sm:px-8 lg:px-[52px] lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/interpretation-bg.webp`}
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
            "linear-gradient(90deg, rgba(4, 16, 24, 0.88) 22%, rgba(4, 16, 24, 0.45) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] grid-cols-1 gap-[40px] lg:min-h-[560.31px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-[56px]">
        <div className="flex flex-col gap-[16.94px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[44px]">
            Five layers.
            <br />
            Never one blur.
          </h2>
          <p className="text-[19px] font-normal leading-[29.44px] text-white">
            The same fact, passed through five hands.
            <br className="hidden lg:inline" /> Each layer keeps its own label, so you always
            <br className="hidden lg:inline" /> know who is speaking.
          </p>
        </div>

        <div className="flex flex-col gap-[16px]">
          <ol className="flex flex-col gap-[10px]">
            {LAYERS.map((layer) => (
              <li
                key={layer.chip}
                className="flex flex-col gap-[10px] rounded-[14px] bg-white/96 px-[26px] py-[20px] sm:flex-row sm:items-center sm:gap-[20px]"
              >
                <div className="flex w-full shrink-0 flex-col gap-[6px] sm:w-[210px]">
                  <div>
                    <span
                      className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${layer.chipClass}`}
                    >
                      {layer.chip}
                    </span>
                  </div>
                  <p className="text-[14.5px] font-normal leading-[1.5] text-[#56637A]">
                    {layer.caption}
                  </p>
                </div>
                <p className="flex-1 text-[18px] font-semibold leading-[1.45] text-[#171334]">
                  {layer.quote}
                </p>
              </li>
            ))}
          </ol>

          <div>
            <span className="inline-flex items-center rounded-[7px] bg-[#FFF0D2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7A4B00]">
              Fictional
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
