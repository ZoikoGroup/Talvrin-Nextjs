import type { LucideIcon } from "lucide-react";
import {
  LayoutGrid,
  FileText,
  Activity,
  Bell,
  Sparkles,
  BarChart3,
  FolderOpen,
  BookOpen,
  Compass,
  Link2,
  Key,
  User,
  Briefcase,
  Users,
  Building2,
  Landmark,
  Search,
  Network,
  RefreshCw,
  Landmark as Bank,
  Scale,
  Globe,
  Map,
  Layers,
  LineChart,
  BookMarked,
  Lightbulb,
  Calendar,
  FileCheck,
  HelpCircle,
  Book,
  Code2,
  Terminal,
  Shield,
  Lock,
  Database,
  Scale as Balance,
  Eye,
  Server,
  FileWarning,
  Info,
  Target,
  Handshake,
  Mail,
  Newspaper,
  Building,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type NavGroup = {
  label: string;
  href: string;
  items: NavLink[];
};

/** Primary header navigation (also used by mobile). */
export const primaryNav: NavGroup[] = [
  {
    label: "Product",
    href: "/product",
    items: [
      { label: "Research Workspace", href: "/product/research-workspace" },
      { label: "Evidence & Provenance", href: "/product/evidence" },
      { label: "Research Monitoring", href: "/product/monitoring" },
      { label: "Watchlists & Alerts", href: "/product/watchlists" },
      { label: "AI-Assisted Research", href: "/product/ai-assistance" },
      { label: "Platform Overview", href: "/product/platform-overview" },
      { label: "How Talvrin Works", href: "/how-talvrin-works" },
    ],
  },
  {
    label: "Markets",
    href: "/markets",
    items: [
      { label: "Fixed Income & Sovereign Debt", href: "/markets/fixed-income" },
      { label: "Equities", href: "/markets/equities" },
      { label: "Funds & ETFs", href: "/markets/funds-etfs" },
      { label: "Currencies & FX", href: "/markets/currencies-fx" },
      { label: "Digital Assets", href: "/markets/digital-assets" },
      { label: "Macro & Economics", href: "/markets/macro-economics" },
      {
        label: "Coverage & Availability",
        href: "/markets/coverage-availability",
      },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    items: [
      {
        label: "Self-Directed Investors",
        href: "/solutions/individual-investors",
      },
      {
        label: "Investment Professionals",
        href: "/solutions/investment-professionals",
      },
      {
        label: "Independent Researchers",
        href: "/solutions/independent-researchers",
      },
      { label: "Research Teams", href: "/solutions/research-teams" },
      { label: "Asset Managers", href: "/asset-managers" },
      {
        label: "Wealth & Advisory Research",
        href: "/solutions/wealth-advisory-research",
      },
      { label: "Enterprise", href: "/solutions/enterprise" },
    ],
  },
  {
    label: "Research",
    href: "/research",
    items: [
      { label: "Market Intelligence", href: "/research/market-intelligence" },
      { label: "Research Library", href: "/research/research-library" },
      { label: "Research Guides", href: "/research-guides" },
      { label: "Market Explainers", href: "/research/market-explainers" },
      { label: "Economic Calendar", href: "/research/economic-calendar" },
      { label: "Talvrin Methodology", href: "/research/talvrin-methodology" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Getting Started", href: "/resources/getting-started" },
      { label: "Documentation", href: "/resources/documentation" },
      { label: "Help Center", href: "/resources/help-center" },
      { label: "FAQs", href: "/resources/faqs" },
      { label: "API & Integrations", href: "/resources/api-integrations" },
      { label: "Release Notes", href: "/resources/release-notes" },
    ],
  },
  {
    label: "Trust",
    href: "/trust",
    items: [
      { label: "Trust Center", href: "/trust/trust-center" },
      { label: "Evidence Standards", href: "/trust/evidence-standards" },
      { label: "Security", href: "/trust/security" },
      { label: "Privacy", href: "/trust/privacy" },
      { label: "AI Principles", href: "/trust/ai-principles" },
      { label: "Service Status", href: "/trust/service-status" },
    ],
  },
  {
    label: "Company",
    href: "/company",
    items: [
      { label: "About Talvrin", href: "/about-talvrin" },
      { label: "Mission & Vision", href: "/company/mission-vision" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/company/contact" },
      { label: "Partnerships", href: "/connect/partnerships" },
      { label: "Media Inquiries", href: "/company/press-media" },
    ],
  },
];

export type MegaMenuItem = {
  title: string;
  href: string;
  icon?: LucideIcon;
};

export type MegaMenuColumn = {
  heading: string;
  items: MegaMenuItem[];
};

export type MegaMenuPromo = {
  src: string;
  alt?: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
};

export type MegaMenuContent = {
  columns: MegaMenuColumn[];
  promo: MegaMenuPromo;
};

/** Rich mega-menu content keyed by primaryNav label. Images: /navbar/1.png … 7.png */
export const megaMenus: Record<string, MegaMenuContent> = {
  Product: {
    columns: [
      {
        heading: "Core Platform",
        items: [
          {
            title: "Research Workspace",
            href: "/product/research-workspace",
            icon: LayoutGrid,
          },
          {
            title: "Evidence & Provenance",
            href: "/product/evidence",
            icon: FileText,
          },
          {
            title: "Research Monitoring",
            href: "/product/monitoring",
            icon: Activity,
          },
          {
            title: "Watchlists & Alerts",
            href: "/product/watchlists",
            icon: Bell,
          },
        ],
      },
      {
        heading: "Intelligence",
        items: [
          {
            title: "AI-Assisted Research",
            href: "/product/ai-assistance",
            icon: Sparkles,
          },
          {
            title: "Financial Analytics",
            href: "/product/financial-analytics",
            icon: BarChart3,
          },
          {
            title: "Saved Research & Projects",
            href: "/saved-research",
            icon: FolderOpen,
          },
          {
            title: "Research Methodology",
            href: "/research/talvrin-methodology",
            icon: BookOpen,
          },
        ],
      },
      {
        heading: "Get Started",
        items: [
          {
            title: "Platform Overview",
            href: "/product/platform-overview",
            icon: Compass,
          },
          {
            title: "How Talvrin Works",
            href: "/how-talvrin-works",
            icon: Link2,
          },
          {
            title: "Request Access",
            href: "/connect/request-access",
            icon: Key,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/1.png",
      alt: "Platform overview",
      title: "See the evidence. Before you trust the view.",
      ctaLabel: "Platform Overview",
      ctaHref: "/product/platform-overview",
    },
  },

  Markets: {
    columns: [
      {
        heading: "Asset Classes",
        items: [
          {
            title: "Fixed Income & Sovereign Debt",
            href: "/markets/fixed-income",
            icon: Landmark,
          },
          {
            title: "Equities",
            href: "/markets/equities",
            icon: LineChart,
          },
          {
            title: "Funds & ETFs",
            href: "/markets/funds-etfs",
            icon: Layers,
          },
          {
            title: "Currencies & FX",
            href: "/markets/currencies-fx",
            icon: RefreshCw,
          },
          {
            title: "Digital Assets",
            href: "/markets/digital-assets",
            icon: Network,
          },
        ],
      },
      {
        heading: "Economic Intelligence",
        items: [
          {
            title: "Macro & Economics",
            href: "/markets/macro-economics",
            icon: BarChart3,
          },
          {
            title: "Central Banks",
            href: "/markets/central-banks",
            icon: Bank,
          },
          {
            title: "Policy & Regulation",
            href: "/markets/policy-regulation",
            icon: Scale,
          },
        ],
      },
      {
        heading: "Coverage",
        items: [
          {
            title: "Global Markets",
            href: "/markets/global-markets",
            icon: Globe,
          },
          {
            title: "Coverage & Availability",
            href: "/markets/coverage-availability",
            icon: Map,
          },
          {
            title: "Supported Jurisdictions",
            href: "/markets/supported-jurisdictions",
            icon: Building,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/2.png",
      alt: "Global markets coverage",
      title: "One evidence architecture. Global public markets.",
      ctaLabel: "Coverage & Availability",
      ctaHref: "/markets/coverage-availability",
    },
  },

  Solutions: {
    columns: [
      {
        heading: "Individuals",
        items: [
          {
            title: "Self-Directed Investors",
            href: "/solutions/individual-investors",
            icon: User,
          },
          {
            title: "Investment Professionals",
            href: "/solutions/investment-professionals",
            icon: Briefcase,
          },
          {
            title: "Independent Researchers",
            href: "/solutions/independent-researchers",
            icon: Search,
          },
        ],
      },
      {
        heading: "Organizations",
        items: [
          {
            title: "Research Teams",
            href: "/solutions/research-teams",
            icon: Users,
          },
          {
            title: "Asset Managers",
            href: "/asset-managers",
            icon: Building2,
          },
          {
            title: "Wealth & Advisory Research",
            href: "/solutions/wealth-advisory-research",
            icon: Landmark,
          },
          {
            title: "Financial Institutions",
            href: "/solutions/financial-institutions",
            icon: Bank,
          },
          {
            title: "Enterprise",
            href: "/solutions/enterprise",
            icon: Building,
          },
        ],
      },
      {
        heading: "Workflows",
        items: [
          {
            title: "Source Verification",
            href: "/solutions/source-verification",
            icon: FileCheck,
          },
          {
            title: "Cross-Market Research",
            href: "/solutions/cross-market-research",
            icon: Network,
          },
          {
            title: "Continuous Monitoring",
            href: "/solutions/continuous-monitoring",
            icon: Activity,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/3.png",
      alt: "Built for people who need to know why",
      title: "Built for people who need to know why.",
      ctaLabel: "Request Access",
      ctaHref: "/connect/request-access",
    },
  },

  Research: {
    columns: [
      {
        heading: "Research Content",
        items: [
          {
            title: "Market Intelligence",
            href: "/research/market-intelligence",
            icon: LineChart,
          },
          {
            title: "Research Library",
            href: "/research/research-library",
            icon: BookMarked,
          },
          {
            title: "Research Guides",
            href: "/research-guides",
            icon: BookOpen,
          },
          {
            title: "Market Explainers",
            href: "/research/market-explainers",
            icon: Lightbulb,
          },
        ],
      },
      {
        heading: "Markets & Policy",
        items: [
          {
            title: "Economic Calendar",
            href: "/research/economic-calendar",
            icon: Calendar,
          },
          {
            title: "Central Bank Research",
            href: "/research/central-bank-research",
            icon: Bank,
          },
          {
            title: "Policy Research",
            href: "/research/policy-regulatory-intelligence",
            icon: Scale,
          },
        ],
      },
      {
        heading: "Research Standards",
        items: [
          {
            title: "Talvrin Methodology",
            href: "/research/talvrin-methodology",
            icon: BookOpen,
          },
          {
            title: "Research Updates",
            href: "/research/research-updates",
            icon: RefreshCw,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/4.png",
      alt: "Research library",
      title: "Understand the markets behind the evidence.",
      ctaLabel: "Research Library",
      ctaHref: "/research/research-library",
    },
  },

  Resources: {
    columns: [
      {
        heading: "Learn",
        items: [
          {
            title: "Getting Started",
            href: "/resources/getting-started",
            icon: Compass,
          },
          {
            title: "Documentation",
            href: "/resources/documentation",
            icon: FileText,
          },
          {
            title: "Knowledge Base",
            href: "/resources/knowledge-base",
            icon: Book,
          },
          {
            title: "Glossary",
            href: "/research/glossary",
            icon: BookOpen,
          },
        ],
      },
      {
        heading: "Support",
        items: [
          {
            title: "Help Center",
            href: "/resources/help-center",
            icon: HelpCircle,
          },
          {
            title: "FAQs",
            href: "/resources/faqs",
            icon: Info,
          },
          {
            title: "Contact Support",
            href: "/resources/contact-support",
            icon: Mail,
          },
          {
            title: "Release Notes",
            href: "/resources/release-notes",
            icon: Newspaper,
          },
        ],
      },
      {
        heading: "Technical Resources",
        items: [
          {
            title: "API & Integrations",
            href: "/resources/api-integrations",
            icon: Code2,
          },
          {
            title: "Developer Documentation",
            href: "/resources/developer-documentation",
            icon: Terminal,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/5.png",
      alt: "FAQs",
      title: "Frequently asked, answered first.",
      ctaLabel: "FAQs",
      ctaHref: "/resources/faqs",
    },
  },

  Trust: {
    columns: [
      {
        heading: "Evidence & Data",
        items: [
          {
            title: "Trust Center",
            href: "/trust/trust-center",
            icon: Shield,
          },
          {
            title: "Evidence Standards",
            href: "/trust/evidence-standards",
            icon: FileCheck,
          },
          {
            title: "Data Sources",
            href: "/trust/data-sources",
            icon: Database,
          },
          {
            title: "Data Rights",
            href: "/trust/data-rights",
            icon: Scale,
          },
        ],
      },
      {
        heading: "Governance",
        items: [
          {
            title: "Security",
            href: "/trust/security",
            icon: Lock,
          },
          {
            title: "Privacy",
            href: "/trust/privacy",
            icon: Eye,
          },
          {
            title: "Global Data Governance",
            href: "/trust/global-data-governance",
            icon: Globe,
          },
          {
            title: "AI Principles",
            href: "/trust/ai-principles",
            icon: Sparkles,
          },
        ],
      },
      {
        heading: "Operations",
        items: [
          {
            title: "Service Status",
            href: "/trust/service-status",
            icon: Server,
          },
          {
            title: "Compliance & Disclosures",
            href: "/trust/compliance-disclosures",
            icon: FileWarning,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/6.png",
      alt: "Trust Center",
      title: "Global intelligence requires global-grade controls.",
      ctaLabel: "Trust Center",
      ctaHref: "/trust/trust-center",
    },
  },

  Company: {
    columns: [
      {
        heading: "About",
        items: [
          {
            title: "About Talvrin",
            href: "/about-talvrin",
            icon: Info,
          },
          {
            title: "Mission & Vision",
            href: "/company/mission-vision",
            icon: Target,
          },
          {
            title: "Our Approach",
            href: "/company/our-approach",
            icon: Compass,
          },
        ],
      },
      {
        heading: "Organization",
        items: [
          {
            title: "Governance",
            href: "/company/governance",
            icon: Balance,
          },
          {
            title: "Careers",
            href: "/careers",
            icon: Briefcase,
          },
        ],
      },
      {
        heading: "Engage",
        items: [
          {
            title: "Contact",
            href: "/company/contact",
            icon: Mail,
          },
          {
            title: "Partnerships",
            href: "/connect/partnerships",
            icon: Handshake,
          },
          {
            title: "Media Inquiries",
            href: "/company/press-media",
            icon: Newspaper,
          },
        ],
      },
    ],
    promo: {
      src: "/navbar/7.png",
      alt: "About Talvrin",
      title: "The evidence layer for global public markets.",
      ctaLabel: "About Talvrin",
      ctaHref: "/about-talvrin",
    },
  },
};

/** Footer data (unchanged structure, kept for completeness) */
export const footerNav: NavGroup[] = [
  ...primaryNav,
  {
    label: "Developers",
    href: "/developers",
    items: [
      { label: "Developer Overview", href: "/developers/overview" },
      { label: "API Documentation", href: "/developers/api-documentation" },
      { label: "Data APIs", href: "/developers/data-apis" },
      { label: "Integrations", href: "/developers/integrations" },
      { label: "Authentication", href: "/developers/authentication" },
      { label: "SDKs", href: "/developers/sdks" },
      { label: "Developer Status", href: "/developers/status" },
      { label: "Changelog", href: "/developers/changelog" },
    ],
  },
  {
    label: "Support",
    href: "/support",
    items: [
      { label: "Help Center", href: "/support/help-center" },
      { label: "Contact Support", href: "/support/contact-support" },
      { label: "Account Support", href: "/support/account-support" },
      {
        label: "Accessibility Support",
        href: "/support/accessibility-support",
      },
      { label: "Report a Problem", href: "/support/report-a-problem" },
      { label: "System Status", href: "/support/system-status" },
      { label: "Security Contact", href: "/security-contact" },
    ],
  },
  {
    label: "Global",
    href: "/global",
    items: [
      { label: "Global Coverage", href: "/global/coverage" },
      { label: "Americas", href: "/global/americas" },
      { label: "Europe", href: "/global/europe" },
      { label: "Asia-Pacific", href: "/global/asia-pacific" },
      { label: "Middle East", href: "/global/middle-east" },
      { label: "Africa", href: "/global/africa" },
      { label: "Global Institutions", href: "/global-institutions" },
      { label: "Language & Region", href: "/global/language-region" },
    ],
  },
  {
    label: "Legal",
    href: "/company/legal",
    items: [
      { label: "Terms of Service", href: "/legal/terms-of-service" },
      { label: "Privacy Notice", href: "/legal/privacy-notice" },
      { label: "Cookie Notice", href: "/legal/cookie-notice" },
      { label: "Acceptable Use", href: "/legal/acceptable-use" },
      { label: "Accessibility", href: "/legal/accessibility" },
      {
        label: "Data Processing Addendum",
        href: "/legal/data-processing-addendum",
      },
      { label: "AI Terms", href: "/legal/ai-terms" },
      {
        label: "Data & Market Information Terms",
        href: "/legal/data-market-information-terms",
      },
      { label: "Legal Notices", href: "/legal/legal-notices" },
    ],
  },
  {
    label: "Connect",
    href: "/connect",
    items: [
      { label: "Contact Talvrin", href: "/connect/contact-talvrin" },
      { label: "Request Access", href: "/connect/request-access" },
      { label: "Enterprise Enquiries", href: "/connect/enterprise-enquiries" },
      { label: "Press Enquiries", href: "/connect/press-enquiries" },
      { label: "Partnerships", href: "/connect/partnerships" },
      {
        label: "Data Provider Enquiries",
        href: "/connect/data-provider-enquiries",
      },
      { label: "Careers", href: "/careers" },
    ],
  },
];

export const footerDisclosures: { title: string; body: string }[] = [
  {
    title: "Corporate Identity",
    body: "Talvrin is a trading name of Zoiko Markets, a Zoiko Financial Group company.",
  },
  {
    title: "Research / Non-Advice Position",
    body: "Information is provided for research purposes and does not constitute investment, legal, tax or other professional advice, or a recommendation to buy or sell any financial instrument.",
  },
  {
    title: "Market and Source Information",
    body: "Market, issuer and third-party information may be subject to source, licensing, timing and entitlement conditions. Review underlying sources and exercise independent professional judgment.",
  },
  {
    title: "AI-Assisted Output",
    body: "AI-assisted outputs may contain errors or omissions and should not be treated as authoritative evidence. Supporting sources should be reviewed independently.",
  },
];

export const footerLegalLinks: NavLink[] = [
  { label: "Terms", href: "/legal/terms-of-service" },
  { label: "Privacy", href: "/legal/privacy-notice" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Accessibility", href: "/legal/accessibility" },
  { label: "Legal", href: "/company/legal" },
  { label: "Cookie Preferences", href: "/legal/cookie-preferences" },
];

export const socialLinks: { label: string; href: string }[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "X", href: "https://x.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
];

export const officeLocations: { title: string; lines: string[] }[] = [
  {
    title: "Global Headquarters",
    lines: ["1401 21st Street, Suite R", "Sacramento, CA 95811, USA"],
  },
  {
    title: "European Headquarters",
    lines: ["167-169 Great Portland Street, 5th Floor", "London W1W 5PF, UK"],
  },
];
