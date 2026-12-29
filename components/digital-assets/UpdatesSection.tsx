import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const updates = [
  {
    date: "Jun 24, 2026",
    tag: "New",
    tagClass: "bg-[#ddf5e5] text-[#13602f]",
    title: "Two tokens, one symbol: how to tell EXA apart",
    description: "First published version.",
  },
  {
    date: "Jun 20, 2026",
    tag: "Corrected",
    tagClass: "bg-[#fff0d2] text-[#7a4b00]",
    title: "EXA daily price for June 19",
    description:
      "Changed from 109.50 to 105.50 after the publisher fixed an error. Both values are kept.",
  },
  {
    date: "Jun 10, 2026",
    tag: "Withdrawn",
    tagClass: "bg-[#fde5e2] text-[#97231a]",
    title: "Supply estimate for an example token",
    description:
      "The source retracted its figures. The article was removed from the library and this notice remains.",
  },
  {
    date: "Jun 1, 2026",
    tag: "Method",
    tagClass: "bg-[#e7e2ff] text-[#3f2cbf]",
    title: "Combined price, version 2",
    description:
      "Venues must now pass a volume review before they are counted.",
  },
];

export default function UpdatesSection() {
  return (
    <section className="bg-white py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-[72px]">
          <Reveal className="flex flex-col gap-[30px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
                Research updates
              </h2>
              <span className="inline-flex items-center rounded-[7px] bg-[#fff0d2] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#7a4b00]">
                Sample entries
              </span>
            </div>

            <ol>
              {updates.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-3 border-t border-[#dcdaea] py-[22px] sm:flex-row sm:items-start sm:gap-[20px]"
                >
                  <span className="w-[110px] shrink-0 text-[16px] leading-[24.8px] text-[#56637a]">
                    {item.date}
                  </span>

                  <div className="w-[118px] shrink-0">
                    <span
                      className={`inline-flex items-center rounded-[7px] px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] ${item.tagClass}`}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-[4px]">
                    <h3 className="text-[20px] font-bold leading-[26px] text-[#171334]">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} as="div" className="flex flex-col gap-[8px]">
            <aside id="monitoring" className="flex flex-col">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[16px] bg-[#171334]">
                <Image
                  src="/images/markets/digital-assets/updates-phone-sofa.webp"
                  alt="Person tapping a phone while sitting on a sofa"
                  fill
                  sizes="(min-width: 1024px) 390px, 100vw"
                  className="object-cover"
                />
              </div>
              <h3 className="pt-[21px] text-[23px] font-bold leading-[1.3] text-[#171334]">
                No watchlists or alerts yet
              </h3>
              <p className="pt-[7px] text-[16px] leading-[24.8px] text-[#46566d]">
                Monitoring is not switched on for digital assets, so there is
                nothing to sign up for. If it is released, it will be opt-in.
              </p>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
