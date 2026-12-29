export type FooterLink = { label: string; href: string };
export type FooterGroup = { title: string; links: FooterLink[] };

const l = (label: string, href: string): FooterLink => ({ label, href });

// "\n" reproduces the Figma line breaks on desktop
export const footerColumns: FooterGroup[] = [
  {
    title: "Product",
    links: [
      l("Research Workspace", "/product/research-workspace"),
      l("Evidence &\nProvenance", "/product/evidence"),
      l("Research Monitoring", "/product/monitoring"),
      l("Watchlists & Alerts", "/product/watchlists"),
      l("AI Assistance", "/product/ai-assistance"),
      l("Platform Overview", "/product/overview"),
    ],
  },
  {
    title: "Markets",
    links: [
      l("Global Markets", "/markets/global-markets"),
      l("Equities", "/markets/equities"),
      l("Fixed Income", "/markets/fixed-income"),
      l("Funds & Other Assets", "/markets/funds-other-assets"),
      l("Macro & Economics", "/markets/macro-economics"),
      l("Market Coverage", "/markets/market-coverage"),
      l("Supported\nJurisdictions", "/markets/supported-jurisdictions"),
    ],
  },
  {
    title: "Solutions",
    links: [
      l("Individual Investors", "/solutions/individual-investors"),
      l("Investment\nProfessionals", "/solutions/investment-professionals"),
      l("Research Teams", "/solutions/research-teams"),
      l("Asset Managers", "/asset-managers"),
      l("Wealth & Advisory", "/solutions/wealth-advisory-research"),
      l("Financial Institutions", "/solutions/financial-institutions"),
      l("Enterprise", "/solutions/enterprise"),
    ],
  },
  {
    title: "Research",
    links: [
      l("Market Intelligence", "/research/market-intelligence"),
      l("Research Library", "/research/research-library"),
      l("Economic Calendar", "/research/economic-calendar"),
      l("Central Banks", "/markets/central-banks"),
      l("Policy & Regulation", "/research/policy-regulatory-intelligence"),
      l("Market Explainers", "/research/market-explainers"),
      l("Talvrin Methodology", "/research/talvrin-methodology"),
    ],
  },
  {
    title: "Resources",
    links: [
      l("Help Center", "/resources/help-center"),
      l("Getting Started", "/resources/getting-started"),
      l("Documentation", "/resources/documentation"),
      l("API &\nIntegrations", "/resources/api-integrations"),
      l("Research Guides", "/research-guides"),
      l("Glossary", "/research/glossary"),
      l("FAQs", "/resources/faqs"),
      l("Release Notes", "/resources/release-notes"),
    ],
  },
  {
    title: "Trust",
    links: [
      l("Trust Center", "/trust/trust-center"),
      l("Evidence\nStandards", "/trust/evidence-standards"),
      l("Data Sources", "/trust/data-sources"),
      l("Data Rights", "/trust/data-rights"),
      l("Security", "/trust/security"),
      l("Privacy", "/trust/privacy"),
      l("AI Principles", "/trust/ai-principles"),
      l("Service Status", "/trust/service-status"),
    ],
  },
  {
    title: "Company",
    links: [
      l("About Talvrin", "/about-talvrin"),
      l("About Zoiko Markets", "#"),
      l("Zoiko Financial\nGroup", "/zoiko-financial-group"),
      l("Leadership", "/leadership"),
      l("Careers", "/careers"),
      l("Newsroom", "/company/newsroom"),
      l("Press & Media", "/company/press-media"),
      l("Contact", "/company/contact"),
    ],
  },
];

export const offices = [
  {
    title: "Global Headquarters — USA",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
  },
  {
    title: "European Headquarters — UK",
    lines: [
      "167–169 Great Portland Street,",
      "5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-Asian Headquarters — India",
    lines: [
      "No. 17, 2nd Floor, 7th Main Road,",
      "II Stage, Hoysala Nagar, Indiranagar,",
      "Bengaluru North, Bengaluru,",
      "Karnataka 560038, India",
    ],
  },
  {
    title: "Pan-African Headquarters — South Africa",
    lines: [
      "9th Floor, 5th Street, Sandhurst,",
      "Sandton, Johannesburg,",
      "Gauteng 2196, South Africa",
    ],
  },
];

export const legalLinks: FooterLink[] = [
  l("Terms of Service", "/legal/terms-of-service"),
  l("Privacy", "/legal/privacy-notice"),
  l("Cookies", "/legal/cookie-notice"),
  l("Accessibility", "/legal/accessibility"),
  l("Legal", "/company/legal"),
  l("Cookie Preferences", "/legal/cookie-preferences"),
];
