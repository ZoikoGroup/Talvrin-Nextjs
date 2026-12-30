import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { IMAGE_DIR } from "./data";

export default function HeroSection({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  return (
    <section className="relative overflow-hidden bg-[#f3f1ea] pb-[250px] pt-16 lg:min-h-[768px] lg:pb-[300px] lg:pt-[96px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[320px] lg:h-[500px]"
      >
        <Image
          src={`${IMAGE_DIR}/hero-trading-desk.webp`}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#f3f1ea_0%,rgba(243,241,234,0.88)_22%,rgba(243,241,234,0.5)_40%,rgba(243,241,234,0)_58%)]" />
      </div>

      <Container className="relative">
        <Reveal className="mx-auto flex max-w-[700px] flex-col items-center text-center">
          <p className="text-[16px] font-semibold uppercase leading-[26px] tracking-[0.64px] text-[#5a43ea]">
            Resources / Knowledge base
          </p>
          <h1 className="mt-[14px] max-w-[660px] text-4xl font-bold leading-[1.05] tracking-[-1.2px] text-[#171334] sm:text-5xl lg:text-[56px]">
            Find the guidance you need to work with Talvrin.
          </h1>
          <p className="mt-[20px] max-w-[640px] text-[19px] leading-[1.5] text-[#2f2b4d]">
            Explore approved guides, evidence concepts and troubleshooting for
            the source-linked research workflow.
          </p>

          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              const value = new FormData(event.currentTarget).get("guide");
              onSearch(String(value ?? "").trim());
            }}
            className="mt-[28px] flex w-full max-w-[660px] gap-2 rounded-[14px] bg-white p-[8px] shadow-[0px_18px_44px_0px_rgba(23,19,52,0.16)] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#5a43ea]"
          >
            <input
              type="search"
              name="guide"
              aria-label="Search guides and topics"
              placeholder="Search guides and topics"
              className="h-[52px] min-w-0 flex-1 bg-transparent px-[12px] text-[17px] text-[#171334] outline-none placeholder:text-[#6b7280] sm:px-[16px] sm:text-[18px]"
            />
            <button
              type="submit"
              className="h-[52px] cursor-pointer rounded-[8px] bg-[#6f5bff] px-[18px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f2cbf] sm:px-[27px]"
            >
              Search
            </button>
          </form>

          <p className="mt-[16px] text-[14.5px] leading-[22px] text-[#2f2b4d]">
            Search covers the sample guides on this page only.{" "}
            <Link
              href="#topics"
              className="font-semibold text-[#4a35d0] hover:underline"
            >
              Browse help topics
            </Link>{" "}
            or see{" "}
            <Link
              href="/resources/getting-started"
              className="font-semibold text-[#4a35d0] hover:underline"
            >
              Getting Started
            </Link>
            .
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
