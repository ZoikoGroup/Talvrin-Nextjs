import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const questions = [
  {
    title: "Which evidence supports a currency view?",
    description: "Follow a rate back to its publisher, date and version.",
    icon: "/images/markets/currencies-fx/icon-q-evidence.svg",
    href: "#evidence",
  },
  {
    title: "How did rates move around a policy release?",
    description: "See events and rates side by side, without a claimed cause.",
    icon: "/images/markets/currencies-fx/icon-q-policy.svg",
    href: "#policy",
  },
  {
    title: "Can I compare several currencies reliably?",
    description: "Match the dates and the direction first.",
    icon: "/images/markets/currencies-fx/icon-q-compare.svg",
    href: "#direction",
  },
  {
    title: "What rights and limits apply?",
    description: "Check permitted use before you quote or export.",
    icon: "/images/markets/currencies-fx/icon-q-rights.svg",
    href: "#limits",
  },
  {
    title: "Can I read the data without the chart?",
    description: "Every chart has a table and a written summary.",
    icon: "/images/markets/currencies-fx/icon-q-table.svg",
    href: "#history",
  },
];

export default function QuestionsSection() {
  return (
    <section className="bg-white pt-[96px]">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-[44px]">
          <Reveal className="relative min-h-[420px] overflow-hidden rounded-[16px] bg-[#171334] lg:min-h-[581px]">
            <Image
              src="/images/markets/currencies-fx/questions-analyst.webp"
              alt="Analyst reviewing currency data on a laptop"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-[26px]">
            <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
              Start with the
              <br />
              question, not the chart.
            </h2>

            <ul className="border-b border-[#dcdaea]">
              {questions.map((item) => (
                <li key={item.title} className="border-t border-[#dcdaea]">
                  <Link
                    href={item.href}
                    className="group flex items-center gap-[18px] px-[4px] py-[18px] transition-colors hover:bg-[#f6f5fb]"
                  >
                    <span className="flex size-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[#efecff]">
                      <Image
                        src={item.icon}
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="shrink-0"
                      />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                      <b className="text-[19px] font-bold leading-[1.35] text-[#171334] transition-colors group-hover:text-[#5a43ea]">
                        {item.title}
                      </b>
                      <span className="text-[16px] leading-[24.8px] text-[#46566d]">
                        {item.description}
                      </span>
                    </span>
                    <Image
                      src="/images/markets/currencies-fx/icon-arrow-right-violet.svg"
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
