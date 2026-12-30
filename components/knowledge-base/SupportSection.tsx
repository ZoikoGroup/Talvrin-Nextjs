import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  FileText,
  Link as LinkIcon,
  ListChecks,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { h2Class } from "@/components/central-bank-research/shared";
import { IMAGE_DIR } from "./data";

const items: { text: string; icon: LucideIcon }[] = [
  { text: "The guide or page you were on", icon: FileText },
  { text: "What you did, and what happened instead", icon: ListChecks },
  { text: "The time it happened, with your time zone", icon: Clock },
  { text: "The source’s name, if one was involved", icon: LinkIcon },
];

export default function SupportSection() {
  return (
    <section className="relative overflow-hidden bg-[#1d130c] py-16 lg:py-[120px]">
      <Image
        src={`${IMAGE_DIR}/support-brick-office-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#1d130c]/80 lg:bg-transparent lg:bg-[linear-gradient(90deg,rgba(29,19,12,0.9)_0%,rgba(29,19,12,0.84)_25%,rgba(29,19,12,0.66)_42%,rgba(29,19,12,0.36)_56%,rgba(29,19,12,0.13)_100%)]"
      />

      <Container className="relative">
        <Reveal className="max-w-[580px]">
          <h2 className={`${h2Class} text-white`}>
            Still stuck? Bring
            <br /> these to a person.
          </h2>
          <p className="mt-[16px] text-[19px] leading-[1.5] text-[#f3eee8]">
            A good description saves everybody a round of questions.
          </p>
          <ul className="mt-[20px]">
            {items.map(({ text, icon: Icon }) => (
              <li
                key={text}
                className="flex items-center gap-[18px] border-t border-white/30 py-[14px] text-[16px] leading-[25px] text-white"
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.9}
                  className="size-[26px] shrink-0 text-[#f5b83d]"
                />
                {text}
              </li>
            ))}
          </ul>
          <div className="mt-[28px] flex flex-wrap gap-[14px]">
            <Link
              href="/resources/help-center"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-transparent bg-[#6f5bff] px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-[#5a43ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Go to Help Center
            </Link>
            <Link
              href="/resources/faqs"
              className="inline-flex min-h-[50px] items-center justify-center rounded-[8px] border border-white px-[26px] text-[17px] font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Read the FAQs
            </Link>
          </div>
          <p className="mt-[16px] text-[14.5px] leading-[22px] text-[#f3eee8]">
            Support hours and reply times have not been confirmed. Leave out
            passwords, codes and personal financial details.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
