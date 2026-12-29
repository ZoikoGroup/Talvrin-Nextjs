import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const features = [
  {
    icon: "/images/markets/currencies-fx/icon-bookmark-violet.svg",
    status: "Not yet confirmed",
    title: "Research view",
    description:
      "Save a question with its pair, dates, rate type and source versions, so someone else can check it.",
  },
  {
    icon: "/images/markets/currencies-fx/icon-bell-violet.svg",
    status: "Not yet confirmed",
    title: "Change monitoring",
    description:
      "Be told when a source is corrected or replaced, with the old and new values side by side.",
  },
];

export default function ResearchViewSection() {
  return (
    <section id="research-view" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[52px]">
          <Reveal className="flex flex-col items-start">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Keep the question and its evidence together.
            </h2>

            <p className="max-w-[640px] pb-[28px] pt-[18px] text-[19px] leading-[1.5] text-[#46566d]">
              These two features are described here so you know the intent.
              Neither is confirmed as available for currencies yet.
            </p>

            <div className="grid w-full grid-cols-1 gap-[18px] sm:grid-cols-2">
              {features.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-start gap-[5.3px] rounded-[16px] border border-[#e1e0ec] bg-white p-[24px]"
                >
                  <div className="flex w-full items-start justify-between gap-2">
                    <Image
                      src={item.icon}
                      alt=""
                      width={32}
                      height={32}
                      unoptimized
                      className="shrink-0"
                    />
                    <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="pt-[10.7px] text-[20px] font-bold leading-[26px] text-[#171334]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-[24px]">
              <Link
                href="/request-access"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf]"
              >
                Request Access
              </Link>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="relative min-h-[400px] overflow-hidden rounded-[16px] bg-[#171334] lg:min-h-[478px]"
          >
            <Image
              src="/images/markets/currencies-fx/research-view-worksheet.webp"
              alt="Team collaborating around a printed research worksheet"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
