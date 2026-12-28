"use client";

import Link from "next/link";
import {
  Globe,
  ChevronDown,
  Layers,
  HelpCircle,
  BarChart2,
  Mail,
} from "lucide-react";
import Container from "../ui/Container";

export default function TopBar() {
  return (
    <div className="border-b border-white/5 bg-[#0B1220] text-[13px] text-white">
      <Container className="flex h-10 items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-white/90 transition-colors hover:text-white"
          >
            <Globe
              className="size-3.5 shrink-0 opacity-90"
              strokeWidth={1.75}
            />
            <span>Global / English</span>
            <ChevronDown
              className="size-3.5 shrink-0 opacity-70"
              strokeWidth={2}
            />
          </button>

          {/* Divider */}
          <span
            className="hidden h-3.5 w-px bg-white/20 sm:block"
            aria-hidden="true"
          />

          <Link
            href="/markets/coverage-availability"
            className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-white sm:inline-flex"
          >
            <Layers
              className="size-3.5 shrink-0 opacity-90"
              strokeWidth={1.75}
            />
            <span>Coverage & Availability</span>
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          <Link
            href="/resources/help-center"
            className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-white sm:inline-flex"
          >
            <HelpCircle
              className="size-3.5 shrink-0 opacity-90"
              strokeWidth={1.75}
            />
            <span>Help Center</span>
          </Link>

          <Link
            href="/trust/service-status"
            className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-white sm:inline-flex"
          >
            <BarChart2
              className="size-3.5 shrink-0 opacity-90"
              strokeWidth={1.75}
            />
            <span>Service Status</span>
          </Link>

          <Link
            href="/connect/contact-sales"
            className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
          >
            <Mail className="size-3.5 shrink-0 opacity-90" strokeWidth={1.75} />
            <span>Contact Sales</span>
          </Link>
        </div>
      </Container>
    </div>
  );
}
