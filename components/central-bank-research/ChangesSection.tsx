import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, SectionIntro, type Tone } from "./shared";

const changes: {
  date: string;
  title: string;
  before: string;
  after: string;
  status: string;
  tone: Tone;
}[] = [
  {
    date: "Jun 18, 2026",
    title: "Governor’s hearing, Southbay",
    before: "August 5, 10:00",
    after: "Canceled. No new date",
    status: "Canceled",
    tone: "red",
  },
  {
    date: "Jun 17, 2026",
    title: "Target range, Northland",
    before: "3.75 to 4.00%",
    after: "4.00 to 4.25%",
    status: "New decision",
    tone: "green",
  },
  {
    date: "Jun 17, 2026",
    title: "Decision notice, Eastmark",
    before: "Version 1, wrong meeting date",
    after: "Version 2, date fixed",
    status: "Corrected",
    tone: "violet",
  },
  {
    date: "Jun 12, 2026",
    title: "Policy meeting, Eastmark",
    before: "July 22, 09:30",
    after: "July 23, 09:30",
    status: "Rescheduled",
    tone: "amber",
  },
  {
    date: "Jun 11, 2026",
    title: "Speech archive, Westhaven",
    before: "Last checked June 4",
    after: "Site did not respond",
    status: "Unavailable",
    tone: "outline",
  },
];

export default function ChangesSection() {
  return (
    <section id="changes" className="scroll-mt-20 bg-white py-16 lg:py-[96px]">
      <Container>
        <SectionIntro
          title={
            <>
              Dates move. Documents
              <br className="hidden sm:block" /> get corrected.
            </>
          }
        >
          Both kinds of change are recorded, and they are kept apart. A new
          meeting date is not a new policy.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[40px]">
          <div className="flex justify-end pb-[12px]">
            <Badge>Illustrative records</Badge>
          </div>
          <ul className="border-b border-[#dcdaea]">
            {changes.map((item) => (
              <li
                key={item.title}
                className="grid grid-cols-1 items-center gap-x-[18px] gap-y-2 border-t border-[#dcdaea] py-[19px] lg:grid-cols-[120px_minmax(0,1fr)_28px_minmax(0,1fr)_140px]"
              >
                <p className="text-[16px] leading-[25px] text-[#56637a]">
                  {item.date}
                </p>
                <div>
                  <h3 className="text-[16px] font-semibold leading-[25px] text-[#171334]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-[#56637a]">
                    <span className="sr-only">Before: </span>
                    {item.before}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden text-[20px] text-[#5a43ea] lg:block"
                >
                  →
                </span>
                <p className="text-[16px] font-semibold leading-[25px] text-[#171334] lg:pl-[8px]">
                  <span aria-hidden="true" className="text-[#5a43ea] lg:hidden">
                    →{" "}
                  </span>
                  <span className="sr-only">After: </span>
                  {item.after}
                </p>
                <div>
                  <Badge tone={item.tone}>{item.status}</Badge>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-[16px] flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            <p className="text-[16px] leading-[25px] text-[#56637a]">
              If a source cannot be reached, we say when it was last checked. We
              do not call it unchanged.
            </p>
            <Link
              href="/product/monitoring"
              className="text-[16px] font-semibold text-[#5a43ea] hover:underline"
            >
              See how Continuous Monitoring works{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
