import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  FileText,
  Monitor,
  Search,
  Share,
  Star,
  ClipboardList,
} from "lucide-react";

const nav = [
  { icon: Search, label: "Research" },
  { icon: BarChart3, label: "Markets" },
  { icon: Star, label: "Watchlists" },
  { icon: Monitor, label: "Monitoring" },
  { icon: BookOpen, label: "Library" },
  { icon: Briefcase, label: "Workspaces" },
  { icon: ClipboardList, label: "Reports" },
] as const;

const tabs = [
  "All",
  "Filings",
  "Transcripts",
  "News",
  "Research",
  "Data",
] as const;

const timeline = [
  ["10-K", "Feb 2"],
  ["Q1 Earnings", "May 2"],
  ["Product Update", "Jun 10"],
  ["Q2 Earnings", "Aug 1"],
  ["8-K Filing", "Oct 28"],
] as const;

const bars = [
  { label: "Revenue", a: 24, b: 31 },
  { label: "Services", a: 20, b: 28 },
  { label: "Other", a: 9, b: 14 },
] as const;

const docs = [
  ["Form 10-K (FY2024)", "Filing"],
  ["Q1 FY2024 Earnings Transcript", "Transcript"],
  ["Form 8-K – Business Update", "Filing"],
] as const;

const card = "rounded-md border border-[#E4E2F0] bg-white";

export default function HeroScreen() {
  return (
    <div className="flex h-[280px] w-[440px] overflow-hidden bg-[#F8F7FD] text-[6.5px] leading-tight text-[#15132E]">
      <aside className="w-[91px] shrink-0 border-r border-[#E4E2F0] bg-[#F3F1FB] px-2 pt-3">
        <img src="/logo.png" alt="Talvrin" className="h-auto w-[70px]" />
        <ul className="mt-3 space-y-1">
          {nav.map(({ icon: Icon, label }, i) => (
            <li key={label}>
              <a
                href="#"
                className={`flex h-[18px] items-center gap-1.5 rounded px-1.5 ${i === 0 ? "bg-[#6C4DF6] text-white" : ""}`}
              >
                <Icon className="size-2" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <div className="min-w-0 flex-1 px-2 pt-2">
        <div className="flex items-center gap-2">
          <div
            className={`${card} flex h-[22px] flex-1 items-center gap-2 px-2 text-[7px] font-semibold`}
          >
            <Search className="size-2.5" />
            What changed in the latest filing?
          </div>
          <span className={`${card} flex h-[18px] items-center gap-1 px-2`}>
            <Share className="size-2" /> Share
          </span>
          <span className="relative">
            <Bell className="size-3" />
            <span className="absolute -right-0.5 -top-0.5 size-1 rounded-full bg-red-500" />
          </span>
          <span className="flex size-[18px] items-center justify-center rounded-full bg-[#15132E] text-[6px] text-white">
            JD
          </span>
        </div>

        <div className="mt-1.5 flex gap-4 border-b border-[#E4E2F0] px-1">
          {tabs.map((tab, i) => (
            <span
              key={tab}
              className={`pb-1 ${i === 0 ? "border-b border-[#6C4DF6] font-bold" : "text-[#5B5875]"}`}
            >
              {tab}
            </span>
          ))}
        </div>

        <div className={`${card} mt-1.5 h-[52px] px-2 pt-1.5`}>
          <p className="font-semibold">Source Evidence Timeline</p>
          <div className="relative mt-1.5 flex justify-between px-3">
            <span className="absolute left-8 right-8 top-[3px] h-px bg-[#8F86B8]" />
            {timeline.map(([label, date], i) => (
              <div
                key={label}
                className="relative flex w-[48px] flex-col items-center"
              >
                <span
                  className={`size-[7px] rounded-full border ${i === 4 ? "border-[#6C4DF6] bg-[#6C4DF6]" : "border-[#15132E] bg-white"}`}
                />
                <b className="mt-0.5 whitespace-nowrap text-[6px]">{label}</b>
                <span className="text-[5.5px] text-[#5B5875]">{date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-1.5 flex h-[75px] gap-1.5">
          <div className={`${card} flex-[1.3] px-2 pt-1.5`}>
            <div className="flex justify-between">
              <b>Key Comparison</b>
              <span className="flex items-center gap-1 text-[5.5px]">
                <i className="size-1.5 bg-[#B3A3F8]" />
                FY23
                <i className="ml-1 size-1.5 bg-[#6C4DF6]" />
                FY24
              </span>
            </div>
            <div className="mt-2 flex items-end justify-around">
              {bars.map((bar) => (
                <div key={bar.label} className="flex flex-col items-center">
                  <div className="flex h-[34px] items-end gap-px">
                    <span
                      className="w-3 bg-[#B3A3F8]"
                      style={{ height: bar.a }}
                    />
                    <span
                      className="w-3 bg-[#6C4DF6]"
                      style={{ height: bar.b }}
                    />
                  </div>
                  <span className="mt-1 text-[5.5px]">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`${card} flex flex-1 gap-1.5 p-2`}>
            <span className="flex size-[18px] shrink-0 items-center justify-center rounded bg-[#6C4DF6] text-white">
              <ArrowLeftRight className="size-2.5" />
            </span>
            <div>
              <b className="text-[7px]">Changes detected</b>
              <p className="mt-1.5 text-[5.8px] leading-[9px] text-[#45425F]">
                Material updates in revenue mix and operating expenses compared
                to the previous period.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-1.5 font-semibold">Source Documents</p>
        <ul className={`${card} mt-1 divide-y divide-[#E4E2F0]`}>
          {docs.map(([name, type]) => (
            <li key={name} className="flex h-[19px] items-center px-1.5">
              <FileText className="mr-2 size-2.5 text-[#6C4DF6]" />
              <a href="#" className="w-[160px]">
                {name}
              </a>
              <span className="rounded bg-[#ECEAF5] px-1.5 py-0.5">{type}</span>
              <span className="ml-auto rounded bg-[#D9F5E3] px-2 py-0.5 text-[#167A45]">
                ✓ Verified
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
