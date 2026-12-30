"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { Badge, SectionIntro, SegmentedControl, type Tone } from "./shared";

type Status = "Scheduled" | "Tentative" | "Rescheduled" | "Canceled";
type Zone = "local" | "utc";

const statusTone: Record<Status, Tone> = {
  Scheduled: "green",
  Tentative: "violet",
  Rescheduled: "amber",
  Canceled: "red",
};

const meetings: {
  month: string;
  day: string;
  title: string;
  institution: string;
  time: Record<Zone, string>;
  note: string;
  status: Status;
}[] = [
  {
    month: "Jul",
    day: "14",
    title: "Policy meeting",
    institution: "Example Bank of Northland",
    time: { local: "14:00 local time", utc: "18:00 UTC" },
    note: "From the bank’s yearly calendar, checked Jun 20",
    status: "Scheduled",
  },
  {
    month: "Jul",
    day: "23",
    title: "Policy meeting",
    institution: "Example Monetary Authority of Eastmark",
    time: { local: "09:30 local time", utc: "00:30 UTC" },
    note: "Moved from July 22. Notice published Jun 12",
    status: "Rescheduled",
  },
  {
    month: "Jul",
    day: "29",
    title: "Minutes of the June meeting",
    institution: "Example Bank of Northland",
    time: { local: "Time not announced", utc: "Time not announced" },
    note: "The bank says “late July”. The day may change",
    status: "Tentative",
  },
  {
    month: "Aug",
    day: "5",
    title: "Governor’s hearing",
    institution: "Example Reserve Bank of Southbay",
    time: { local: "Was 10:00 local time", utc: "Was 08:00 UTC" },
    note: "Canceled Jun 18. No new date",
    status: "Canceled",
  },
  {
    month: "Aug",
    day: "19",
    title: "Policy meeting",
    institution: "Example Bank of Westhaven",
    time: { local: "11:00 local time", utc: "16:00 UTC" },
    note: "From the bank’s yearly calendar, checked Jun 20",
    status: "Scheduled",
  },
];

const filters = [
  { value: "All", label: "All" },
  { value: "Scheduled", label: "Scheduled" },
  { value: "Tentative", label: "Tentative" },
  { value: "Rescheduled", label: "Rescheduled" },
  { value: "Canceled", label: "Canceled" },
] as const;

const zones = [
  { value: "local", label: "Local time" },
  { value: "utc", label: "UTC" },
] as const;

export default function CalendarSection() {
  const [filter, setFilter] = useState<Status | "All">("All");
  const [zone, setZone] = useState<Zone>("local");

  const visible = meetings.filter(
    (item) => filter === "All" || item.status === filter,
  );

  return (
    <section
      id="calendar"
      className="scroll-mt-20 bg-[#f6f5fb] py-16 lg:py-[96px]"
    >
      <Container>
        <SectionIntro
          title={
            <>
              Policy meetings, and
              <br className="hidden sm:block" /> what happened to them.
            </>
          }
        >
          A planned date is not a promise. Each entry says how firm it is and
          who published it.
        </SectionIntro>

        <Reveal delay={0.08} className="mt-[40px]">
          <div className="flex flex-wrap items-center gap-[12px] pb-[18px]">
            <SegmentedControl
              label="Filter meetings by status"
              options={filters}
              value={filter}
              onChange={setFilter}
            />
            <SegmentedControl
              label="Time zone"
              options={zones}
              value={zone}
              onChange={setZone}
            />
            <div className="lg:ml-auto">
              <Badge>Illustrative dates</Badge>
            </div>
          </div>

          <ul>
            {visible.map((item) => (
              <li
                key={`${item.month}-${item.day}`}
                className="grid grid-cols-[74px_minmax(0,1fr)] items-center gap-x-[20px] gap-y-3 border-t border-[#dcdaea] py-[20px] lg:grid-cols-[74px_minmax(0,1fr)_minmax(0,1.05fr)_150px] lg:gap-x-[38px]"
              >
                <p className="flex h-[78px] flex-col items-center justify-center rounded-[12px] bg-[#efecff] text-[#3f2cbf]">
                  <span className="text-[14.5px] leading-[22px]">
                    {item.month}
                  </span>
                  <span className="mt-[6px] text-[28px] font-bold leading-[1.1]">
                    {item.day}
                  </span>
                </p>
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.3] text-[#171334]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-[#56637a]">
                    {item.institution}
                  </p>
                </div>
                <div className="col-start-2 lg:col-start-auto">
                  <p className="text-[16px] font-semibold leading-[24px] text-[#171334]">
                    {item.time[zone]}
                  </p>
                  <p className="text-[16px] leading-[24px] text-[#56637a]">
                    {item.note}
                  </p>
                </div>
                <div className="col-start-2 lg:col-start-auto">
                  <Badge tone={statusTone[item.status]}>{item.status}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
