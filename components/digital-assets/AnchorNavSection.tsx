import Link from "next/link";
import Container from "@/components/ui/Container";

const navItems = [
  { label: "Coverage", href: "#coverage" },
  { label: "Research", href: "#research-library" },
  { label: "Identity", href: "#identity" },
  { label: "Market structure", href: "#market-structure" },
  { label: "History", href: "#history" },
  { label: "Events", href: "#events" },
  { label: "Sources", href: "#sources" },
  { label: "Methodology", href: "#methodology" },
  { label: "Risk", href: "#risk" },
];

export default function AnchorNavSection() {
  return (
    <nav
      aria-label="On this page"
      className="border-b border-[#e5e4ea] bg-white"
    >
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2 lg:h-[64px] lg:py-0">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-2 text-[16px] font-semibold leading-[1.55] text-[#171334] transition-colors hover:text-[#5a43ea] lg:py-[19px]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </Container>
    </nav>
  );
}
