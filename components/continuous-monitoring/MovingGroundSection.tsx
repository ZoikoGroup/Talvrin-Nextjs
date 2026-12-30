import Image from "next/image";
import Link from "next/link";
import {
  FilePlus2,
  FilePenLine,
  MessageSquareText,
  FileX2,
  Unplug,
  Scan,
  ArrowRight,
} from "lucide-react";

const CHANGE_TYPES = [
  {
    title: "A new document",
    description: "Does it answer the same question?",
    icon: FilePlus2,
  },
  {
    title: "A revised figure",
    description: "Which edition did you cite?",
    icon: FilePenLine,
  },
  {
    title: "A clarification",
    description: "Does it change what a word means?",
    icon: MessageSquareText,
  },
  {
    title: "A withdrawal",
    description: "What else supports the claim?",
    icon: FileX2,
  },
  {
    title: "A source goes offline",
    description: "When was it last checked?",
    icon: Unplug,
  },
  {
    title: "A change of scope",
    description: "Does it still cover your case?",
    icon: Scan,
  },
];

export default function MovingGroundSection() {
  return (
    <section className="w-full bg-white text-[#1A1238] antialiased">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left image */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/solutions/continuous-monitoring/2.png"
                alt="Analyst monitoring data across multiple screens"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-8">
            <h2 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl xl:text-[42px]">
              A finished conclusion can still be standing on moving ground.
            </h2>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#55596B]">
              Six things can happen to your sources after you close the file.
              None of them means your work was wrong.
            </p>

            {/* 3x2 feature grid */}
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 md:grid-cols-3">
              {CHANGE_TYPES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex flex-col items-start">
                    <Icon
                      className="h-6 w-6 text-[#6F5BFF]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-base font-bold leading-snug text-[#1A1238]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#55596B]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <Link
                href="#types-of-change"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5B45E0] transition-colors hover:text-[#4A34C9]"
              >
                See each type of change
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
