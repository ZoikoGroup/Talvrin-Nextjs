import { IBM_Plex_Sans } from "next/font/google";
import {
  ArrowUp,
  AtSign,
  ChevronDown,
  Cpu,
  Database,
  Globe,
  Layers,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { footerColumns, legalLinks, offices } from "@/lib/footer";
import SocialIcon from "../ui/SocialIcon";
import FooterColumn from "./FooterColumn";
import FooterWave from "./FooterWave";

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const socials = ["LinkedIn", "X", "YouTube"] as const;

const disclosures = [
  {
    icon: Layers,
    title: "Corporate Identity",
    lines: [
      "Talvrin is a trading name of Zoiko Markets,",
      "a Zoiko Financial Group company.",
    ],
  },
  {
    icon: Scale,
    title: "Research / Non-Advice Position",
    lines: [
      "Information is for research purposes only and",
      "does not constitute investment, legal, tax or",
      "other professional advice.",
    ],
  },
  {
    icon: Database,
    title: "Market & Source Information",
    lines: [
      "Market, issuer and third-party information may be",
      "subject to license, terms and conditions. Review",
      "sources and exercise independent judgment.",
    ],
  },
  {
    icon: Cpu,
    title: "AI-Assisted Output",
    lines: [
      "AI-assisted outputs may contain errors or",
      "omissions and should not be treated as",
      "authoritative evidence.",
    ],
  },
] as const;

const wrap = "mx-auto w-full max-w-[1436px] px-5 sm:px-8";

function Pin() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-[18px] shrink-0 fill-[#8B5CF6]"
      aria-hidden="true"
    >
      <path d="M12 1.5a8.5 8.5 0 0 0-8.5 8.5c0 6 8.5 12.5 8.5 12.5s8.500-6.500 8.500-12.500A8.5 8.5 0 0 0 12 1.500Zm0 11.700a3.200 3.200 0 1 1 0-6.400 3.200 3.200 0 0 1 0 6.400Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      className={`${plex.className} overflow-hidden bg-[#0E0B38] bg-[radial-gradient(ellipse_45%_40%_at_100%_0%,rgba(109,40,217,0.55),transparent)] text-[#C9C6E0]`}
    >
      {/* Brand and link columns */}
      <div className={wrap}>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 pb-8 pt-7 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-[286fr_167fr_170fr_181fr_147fr_135fr_145fr_137fr] xl:gap-x-0">
          <div className="col-span-full xl:[grid-column:auto]">
            <a href="/" aria-label="Talvrin home" className="inline-block">
              <img src="/logo-light.png" alt="Talvrin" className="h-9 w-auto" />
            </a>
            <p className="mt-9 text-[22px] font-bold leading-[26px] text-white">
              The evidence layer for
              <br />
              global public markets.
            </p>
            <span className="mt-4 block h-1 w-11 rounded-full bg-[#8B5CF6]" />
            <p className="mt-3 max-w-[260px] text-sm leading-5">
              Source-linked research, financial analysis and continuous
              monitoring for investors, professionals and institutions
              worldwide.
            </p>
            <p className="mt-3 text-[13px] leading-[18px]">
              A trading name of Zoiko Markets,
              <br />a Zoiko Financial Group company.
            </p>
            <div className="mt-[22px] flex gap-3">
              {socials.map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="flex size-11 items-center justify-center rounded-lg border border-white/40 text-white transition-colors hover:bg-[#7C3AED]"
                >
                  <SocialIcon name={name} className="size-5" />
                </a>
              ))}
              <a
                href="#"
                aria-label="Email"
                className="flex size-11 items-center justify-center rounded-lg border border-white/40 text-white transition-colors hover:bg-[#7C3AED]"
              >
                <AtSign className="size-5" />
              </a>
            </div>
          </div>
          {footerColumns.map((group) => (
            <FooterColumn key={group.title} group={group} />
          ))}
        </div>

        {/* Offices and compliance */}
        <div className="grid gap-6 border-t border-white/20 py-6 sm:grid-cols-2 xl:grid-cols-[245fr_261fr_298fr_338fr_226fr] xl:gap-0">
          {offices.map((office) => (
            <div
              key={office.title}
              className="flex gap-2.5 border-white/20 xl:mr-4 xl:border-r"
            >
              <Pin />
              <div>
                <h4 className="text-[13px] font-semibold leading-5 text-white">
                  {office.title}
                </h4>
                <address className="mt-1.5 text-[13px] not-italic leading-[19px]">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
          ))}
          <div>
            <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
              <ShieldCheck className="size-6 text-[#8B5CF6]" />
              Trusted &amp; Compliant
            </h4>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex size-[62px] flex-col items-center justify-center rounded-full border-2 border-[#60A5FA] bg-[#1565C0] text-white">
                <b className="text-[13px] leading-4">SOC 2</b>
                <span className="text-[11px]">Type II</span>
              </div>
              <div className="flex size-[62px] flex-col items-center justify-center rounded-full border-2 border-white text-white">
                <b className="text-sm leading-4">ISO</b>
                <span className="text-[11px] font-semibold">27001</span>
              </div>
              <div className="flex h-[62px] w-[66px] flex-col items-center justify-center rounded-lg bg-white text-[#15134A]">
                <b className="text-[12px] leading-4">PCI DSS</b>
                <span className="text-[11px]">Compliant</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disclosures */}
        <div className="relative z-10 grid gap-6 border-t border-white/20 pt-6 sm:grid-cols-2 xl:grid-cols-[325fr_342fr_378fr_323fr] xl:gap-0">
          {disclosures.map(({ icon: Icon, title, lines }) => (
            <div
              key={title}
              className="flex gap-4 border-white/20 xl:mr-5 xl:border-r xl:last:mr-0 xl:last:border-r-0"
            >
              <Icon
                className="size-8 shrink-0 text-[#8B5CF6]"
                strokeWidth={1.5}
              />
              <div>
                <h4 className="text-[13px] font-semibold leading-5 text-white">
                  {title}
                </h4>
                <p className="mt-0.5 text-xs leading-[17px]">
                  {lines.map((line) => (
                    <span key={line} className="xl:block">
                      {line}{" "}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <FooterWave />

      {/* Bottom bar */}
      <div className="border-t border-white/20 bg-[#0C0A33]">
        <div
          className={`${wrap} flex min-h-[66px] flex-col gap-4 py-3 text-sm xl:flex-row xl:items-center xl:justify-between`}
        >
          <p>© 2026 Zoiko Markets. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-7 gap-y-2 border-white/20 xl:border-l xl:py-2.5 xl:pl-7"
          >
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#"
              className="flex items-center gap-2 border-white/20 py-2.5 hover:text-white xl:border-l xl:pl-6"
            >
              <Globe className="size-[18px]" />
              English (Global)
              <ChevronDown className="size-4" />
            </a>
            <a
              href="/support/system-status"
              className="flex items-center gap-2.5 border-l border-white/20 py-2.5 pl-5 hover:text-white"
            >
              <span className="size-2.5 rounded-full bg-[#4ADE80]" />
              Service Status
            </a>
            <a
              href="#"
              aria-label="Back to top"
              className="flex size-11 items-center justify-center rounded-full border border-white/50 text-white hover:bg-[#7C3AED]"
            >
              <ArrowUp className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
