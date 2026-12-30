import Image from "next/image";
import Link from "next/link";

const IMAGE_SRC = "/images/solutions/source-verification/1.png";
const IMAGE_ALT = "Researcher checking a source on her computer";

const SOURCE = [
  ["Document", "Notice 14, section 2"],
  ["Publisher", "Example Regulator"],
  ["Edition", "Version 2"],
  ["In force from", "Jul 1, 2026"],
];

export default function SourceVerificationHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#1C1A1D] text-white antialiased">
      {/* Desktop image: starts after the text, on the right side */}
      <div className="absolute inset-y-0 right-0 hidden w-[63%] lg:block">
        <Image
          src={IMAGE_SRC}
          alt={IMAGE_ALT}
          fill
          priority
          sizes="63vw"
          className="object-cover"
        />
        <div className="absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-[#1C1A1D] via-[#1C1A1D]/65 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-14 md:px-8 lg:flex lg:min-h-[640px] lg:items-center lg:py-20">
        <div className="lg:w-[50%]">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#F2B93B]">
            Solutions / Source Verification
          </p>
          <span className="mt-3 block h-1 w-20 rounded-full bg-[#6F5BFF]" />

          <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl xl:text-[54px]">
            Verify the evidence behind your research.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            Inspect source authority, timing, jurisdiction and version before
            relying on a research view.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#verification-workflow"
              className="rounded-lg border border-[#6F5BFF] bg-[#6F5BFF] px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-[#5B45E0]"
            >
              Explore verification workflow
            </Link>
            <Link
              href="#evidence-standards"
              className="rounded-lg border border-white/60 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Read evidence standards
            </Link>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-white/70 sm:text-sm">
            Research and intelligence only. Checking a source does not guarantee
            that it is true.
          </p>
        </div>

        {/* Mobile image */}
        <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
          <Image
            src={IMAGE_SRC}
            alt={IMAGE_ALT}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* Floating card */}
        <div className="mt-4 rounded-2xl bg-white p-6 text-[#1A1238] shadow-[0_20px_45px_rgba(0,0,0,0.3)] lg:absolute lg:bottom-8 lg:right-8 lg:mt-0 lg:w-[380px]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-[#4F38D6]">The claim</h2>
            <span className="rounded-md bg-[#FDF0CF] px-2.5 py-1.5 text-xs font-semibold text-[#7A5400]">
              Illustrative
            </span>
          </div>

          <blockquote className="mt-2 text-lg font-bold leading-snug">
            “The reporting deadline was cut to 20 days.”
          </blockquote>

          <h3 className="mt-4 text-sm font-bold text-[#4F38D6]">Its source</h3>
          <dl className="mt-2 divide-y divide-black/10 border-t border-black/10 text-sm">
            {SOURCE.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[45%_1fr] gap-2 py-3">
                <dt className="text-[#6B6F80]">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
