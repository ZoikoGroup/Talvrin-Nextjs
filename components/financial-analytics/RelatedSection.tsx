import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const relatedItems = [
  {
    title: "Research Workspace →",
    description: "Organize questions, evidence and views in one place.",
    href: "/product/research-workspace",
    image:
      "/images/product/financial-analytics/related-research-workspace.webp",
    alt: "Research Workspace illustration",
  },
  {
    title: "Evidence & Provenance →",
    description: "Follow a statement back to the document behind it.",
    href: "/product/evidence",
    image:
      "/images/product/financial-analytics/related-evidence-provenance.webp",
    alt: "Evidence and provenance illustration",
  },
  {
    title: "Research Monitoring →",
    description: "Know when a source is replaced or revised.",
    href: "/product/monitoring",
    image:
      "/images/product/financial-analytics/related-research-monitoring.webp",
    alt: "Research monitoring shield illustration",
  },
  {
    title: "Global Markets →",
    description: "See which markets are covered, and how deeply.",
    href: "/markets/global-markets",
    image: "/images/product/financial-analytics/related-global-markets.webp",
    alt: "Global markets network illustration",
  },
];

export default function RelatedSection() {
  return (
    <section id="related" className="bg-[#f6f5fb] py-[96px]">
      <Container>
        <Reveal>
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Keep the evidence moving
          </h2>
        </Reveal>

        <div className="mt-[34px] grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {relatedItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <Link href={item.href} className="group flex flex-col gap-[4.4px]">
                <div className="relative h-[250px] w-full overflow-hidden rounded-[16px] bg-[#171334]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 295px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="pt-[11.6px] text-[20px] font-bold leading-[26px] text-[#171334] transition-colors group-hover:text-[#5a43ea]">
                  {item.title}
                </h3>
                <p className="text-[16px] leading-[24.8px] text-[#46566d]">
                  {item.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
