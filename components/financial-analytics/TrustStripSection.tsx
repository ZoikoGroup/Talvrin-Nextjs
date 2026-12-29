import Image from "next/image";
import Container from "@/components/ui/Container";

const trustItems = [
  {
    label: "Source-linked",
    icon: "/images/product/financial-analytics/icon-trust-source-linked.svg",
  },
  {
    label: "Time-aware",
    icon: "/images/product/financial-analytics/icon-trust-time-aware.svg",
  },
  {
    label: "Jurisdiction-aware",
    icon: "/images/product/financial-analytics/icon-trust-jurisdiction-aware.svg",
  },
  {
    label: "AI-assisted, not AI-authoritative",
    icon: "/images/product/financial-analytics/icon-trust-ai-assisted.svg",
  },
];

export default function TrustStripSection() {
  return (
    <div className="border-b border-[#e5e4ea] bg-white py-[24px]">
      <Container>
        <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          {trustItems.map((item) => (
            <li key={item.label} className="flex items-center gap-[12px]">
              <Image
                src={item.icon}
                alt=""
                width={26}
                height={26}
                unoptimized
                className="shrink-0"
              />
              <span className="text-[16px] font-semibold leading-[1.55] text-[#171334]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
