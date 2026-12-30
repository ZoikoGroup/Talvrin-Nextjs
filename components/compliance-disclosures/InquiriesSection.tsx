import Image from "next/image";
import Link from "next/link";
import Container from "../ui/Container";
import Reveal from "../ui/Reveal";
import { IMAGE_DIR } from "./shared";

const INQUIRY_ROUTES = [
  {
    icon: `${IMAGE_DIR}/inquiry-legal.svg`,
    title: "Legal",
    body: "Terms, permissions and the wording on this page.",
    cta: "Contact Zoiko Markets →",
    href: "/company/contact",
  },
  {
    icon: `${IMAGE_DIR}/inquiry-privacy.svg`,
    title: "Privacy",
    body: "Your personal information and your choices.",
    cta: "Go to Privacy →",
    href: "/trust/privacy",
  },
  {
    icon: `${IMAGE_DIR}/inquiry-security.svg`,
    title: "Security",
    body: "A weakness or something suspicious.",
    cta: "Go to Security →",
    href: "/security-contact",
  },
];

export default function InquiriesSection() {
  return (
    <section
      id="inquiries"
      className="relative overflow-hidden bg-[#1a2a33] py-20 lg:py-[96px]"
    >
      <Image
        src={`${IMAGE_DIR}/inquiries-backdrop.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#0e1422b8] via-[#0e142266] via-[55%] to-[#0e1422e0]"
      />

      <Container className="relative z-10">
        <Reveal className="max-w-[640px]">
          <h2 className="text-[34px] font-bold leading-[1.1] tracking-[-0.88px] text-white sm:text-[40px] lg:text-[44px]">
            Send your question
            <br />
            to the right place.
          </h2>
          <p className="mt-4 max-w-[580px] text-[18px] leading-[1.55] text-white sm:text-[19px]">
            Please leave out passwords, account numbers and other private details.
          </p>
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {INQUIRY_ROUTES.map((route, idx) => (
            <Reveal key={route.title} delay={0.05 * idx}>
              <div className="flex h-full flex-col rounded-[16px] bg-white px-7 pb-7 pt-[26px]">
                <Image
                  src={route.icon}
                  alt=""
                  width={34}
                  height={34}
                  className="size-[34px]"
                />
                <h3 className="mt-4 text-[23px] font-bold leading-[1.3] text-[#171334]">
                  {route.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.55] text-[#46566d]">{route.body}</p>
                <div className="mt-auto pt-4">
                  <Link
                    href={route.href}
                    className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[#5a43ea] transition-colors hover:text-[#3f2cbf]"
                  >
                    {route.cta}
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[16px] leading-[1.55] text-white">
          Contact addresses and reply times for these teams have not been confirmed.
        </p>
      </Container>
    </section>
  );
}
