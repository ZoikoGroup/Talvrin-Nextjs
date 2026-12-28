import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import clsx from "clsx";
import type { MegaMenuContent } from "@/lib/navigation";

type MegaMenuPanelProps = {
  content: MegaMenuContent | null;
  isOpen: boolean;
  onNavigate?: () => void;
};

export default function MegaMenuPanel({
  content,
  isOpen,
  onNavigate,
}: MegaMenuPanelProps) {
  return (
    <div
      className={clsx(
        "absolute left-1/2 top-full z-40 w-full max-w-[1292px] -translate-x-1/2 px-4 pt-3 transition-all duration-200 sm:px-6 lg:px-8",
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible -translate-y-1 opacity-0",
      )}
    >
      <div className="flex gap-0 overflow-hidden rounded-2xl border border-[#10211D]/[0.08] bg-white shadow-[0_24px_48px_0_rgba(16,33,29,0.10)]">
        {content && (
          <>
            {/* Left columns */}
            <div className="flex-1 px-7 py-6">
              <div
                className="grid gap-x-10 gap-y-8"
                style={{
                  gridTemplateColumns: `repeat(${content.columns.length}, minmax(0, 1fr))`,
                }}
              >
                {content.columns.map((column) => (
                  <div key={column.heading}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7B61FF]">
                      {column.heading}
                    </p>
                    <ul className="mt-4 space-y-1">
                      {column.items.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={onNavigate}
                              className="group flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-slate-50"
                            >
                              {Icon && (
                                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F3F0FF] text-[#7B61FF]">
                                  <Icon className="size-4" strokeWidth={1.75} />
                                </span>
                              )}
                              <span className="pt-1.5 text-[15px] font-medium leading-none text-[#10211D] transition-colors group-hover:text-[#7B61FF]">
                                {item.title}
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Right promo panel */}
            <div className="relative hidden w-[280px] shrink-0 lg:block">
              <div className="absolute inset-0">
                <Image
                  src={content.promo.src}
                  alt={content.promo.alt || ""}
                  fill
                  className="object-cover"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/40 to-transparent" />
              </div>
              <div className="relative flex h-full flex-col justify-end p-6 text-white">
                <p className="text-[17px] font-semibold leading-snug">
                  {content.promo.title}
                </p>
                {content.promo.ctaLabel && (
                  <Link
                    href={content.promo.ctaHref}
                    onClick={onNavigate}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white/90 transition-colors hover:text-white"
                  >
                    {content.promo.ctaLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
