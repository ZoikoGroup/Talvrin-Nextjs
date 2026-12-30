import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const assetKinds = [
  {
    title: "Native assets",
    diagram: "/images/markets/digital-assets/diagram-native-assets.svg",
    description:
      "The built-in asset of a network, used to pay for activity on it.",
    checkFirst: "which network, and how new supply is created.",
    status: "Not yet confirmed",
  },
  {
    title: "Tokens",
    diagram: "/images/markets/digital-assets/diagram-tokens.svg",
    description: "Issued on top of an existing network through a contract.",
    checkFirst:
      "the exact contract, because names and symbols can be copied.",
    status: "Not yet confirmed",
  },
  {
    title: "Stablecoins",
    diagram: "/images/markets/digital-assets/diagram-stablecoins.svg",
    description:
      "Designed to follow a reference such as a currency. The target is not a guarantee.",
    checkFirst: "the issuer, the reserves and the actual traded price.",
    status: "Not yet confirmed",
  },
  {
    title: "Other classes",
    diagram: "/images/markets/digital-assets/diagram-other-classes.svg",
    description:
      "Anything that does not fit is reviewed before it gets a category of its own.",
    checkFirst: "what the holder actually has a claim to.",
    status: "Not yet confirmed",
  },
];

export default function AssetKindsSection() {
  return (
    <section id="coverage" className="bg-white py-[96px]">
      <Container>
        <Reveal className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          <h2 className="text-3xl font-bold leading-[1.1] tracking-[-0.88px] text-[#171334] sm:text-4xl lg:text-[44px]">
            Four kinds of asset, four different sets of questions.
          </h2>
          <p className="max-w-[640px] text-[19px] leading-[1.5] text-[#46566d]">
            A coin, a token and a stablecoin do not carry the same risks. Each
            kind is kept apart, and nothing is listed as covered until it has
            been approved.
          </p>
        </Reveal>

        <ul className="mt-[44px] grid grid-cols-1 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {assetKinds.map((kind, idx) => (
            <Reveal
              as="li"
              key={kind.title}
              delay={idx * 0.05}
              className={`flex flex-col justify-between ${
                idx > 0 ? "lg:border-l lg:border-[#dcdaea] lg:pl-[30px]" : ""
              } ${idx < assetKinds.length - 1 ? "lg:pr-[30px]" : ""}`}
            >
              <div>
                <div className="h-[132px] w-[190px]">
                  <Image
                    src={kind.diagram}
                    alt={`${kind.title} diagram`}
                    width={190}
                    height={132}
                    unoptimized
                    className="h-[132px] w-[190px]"
                  />
                </div>
                <h3 className="pt-[21px] text-[23px] font-bold leading-[1.3] text-[#171334]">
                  {kind.title}
                </h3>
                <p className="pt-[7px] text-[16px] leading-[24.8px] text-[#46566d]">
                  {kind.description}
                </p>
                <p className="pt-[15px] text-[16px] leading-[24.8px] text-[#171334]">
                  <strong className="font-bold">Check first:</strong>{" "}
                  {kind.checkFirst}
                </p>
              </div>

              <div className="pt-[24px]">
                <span className="inline-flex items-center rounded-[7px] bg-white px-[11px] py-[4px] text-[14px] font-semibold leading-[1.4] text-[#3c4a60] shadow-[inset_0px_0px_0px_1.5px_#97a1b5]">
                  {kind.status}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.12}>
          <p className="mt-[44px] text-[16px] leading-[24.8px] text-[#56637a]">
            This is not a complete list of digital assets. Appearing here is not
            an endorsement or a rating.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
