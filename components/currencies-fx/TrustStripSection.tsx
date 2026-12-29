import Image from "next/image";
import Container from "@/components/ui/Container";

const trustItems = [
  {
    icon: "/images/markets/currencies-fx/icon-trust-base-quote.svg",
    label: "Base and quote always named",
  },
  {
    icon: "/images/markets/currencies-fx/icon-trust-rate-type.svg",
    label: "Rate type always labeled",
  },
  {
    icon: "/images/markets/currencies-fx/icon-trust-date-timezone.svg",
    label: "Date and time zone shown",
  },
  {
    icon: "/images/markets/currencies-fx/icon-trust-not-live.svg",
    label: "Not a live quote service",
  },
];

export default function TrustStripSection() {
  return (
    <section
      aria-label="Key standards"
      className="border-b border-[#dcdaea] bg-white py-[22px]"
    >
      <Container>
        <ul className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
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
              <span className="text-[15.5px] font-semibold leading-[1.55] text-[#171334]">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
