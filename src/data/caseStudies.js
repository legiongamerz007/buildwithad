/**
 * Featured case studies — outcome-first, honest metrics only.
 * Deep stories first; Shopify gallery is supporting proof.
 */
export const CASE_STUDIES = [
  {
    slug: "shopify-commerce",
    title: "Shopify commerce for global DTC",
    eyebrow: "Commerce",
    filter: "commerce",
    summary:
      "Twenty-four-plus storefronts and themes shipped for US, UK, and EU brands — jewelry, wellness, fashion, and specialty retail — with live URLs and conversion-minded UX.",
    outcome:
      "24+ Shopify projects · 14+ live stores · US / UK / EU / DE / NL clients",
    constraint:
      "Side-studio capacity with senior delivery standards — hybrid theme customization over blank-slate rewrites when that ships faster.",
    decisions: [
      "Prioritize mobile conversion paths and clear merchandising hierarchy",
      "Ship maintainable Liquid/theme architecture clients can extend",
      "Keep a visual gallery as proof density, not as the only story",
    ],
    stack: ["Shopify", "Liquid", "Theme customization"],
    liveUrl: null,
    gallery: [
      {
        name: "De Santis Jewelry",
        url: "https://desantisjewelry.com",
        image: "/assets/portfolio/desantis-jewelry.jpg",
        region: "US",
      },
      {
        name: "Harmony Haven Pro",
        url: "https://harmonyhavenpro.com",
        image: "/assets/portfolio/harmony-haven.jpg",
        region: "US",
      },
      {
        name: "Save Earth Co",
        url: "https://save-earth.co.uk",
        image: "/assets/portfolio/save-earth.jpg",
        region: "UK",
      },
      {
        name: "Briggs & Olive",
        url: "https://briggsandolive.com/",
        image: "/assets/portfolio/briggs-olive.jpg",
        region: "US",
      },
      {
        name: "By Royale",
        url: "https://byroyaleonline.com",
        image: "/assets/portfolio/by-royale.jpg",
        region: "US",
      },
      {
        name: "Venamore",
        url: "https://venamore.nl",
        image: "/assets/portfolio/venamore.jpg",
        region: "NL",
      },
    ],
    featured: true,
  },
  {
    slug: "glycorange",
    title: "GlycoRange — diabetes tracking product",
    eyebrow: "Product",
    filter: "apps",
    summary:
      "Own-IP health product: glucose logging, lab-report assistance, and a mobile path — proof that BuildWithAD ships full products, not only client storefronts.",
    outcome: "Live product at glycorange.com · Next.js + mobile stack",
    constraint:
      "Health UX requires clarity over novelty; bilingual / regional needs matter for the audience.",
    decisions: [
      "Ship a usable logging core before feature sprawl",
      "Pair web product with mobile direction (Expo)",
      "Treat the live URL as the case study artefact",
    ],
    stack: ["Next.js", "Fly.io", "Expo"],
    liveUrl: "https://www.glycorange.com",
    gallery: [],
    featured: true,
  },
  {
    slug: "nexabelle-pharma",
    title: "Nexabelle — DTC pharma with packaging QR",
    eyebrow: "Commerce + product",
    filter: "commerce",
    summary:
      "DTC storefront paired with permanent packaging QR architecture — physical product meets durable digital entry points and Pakistan payment realities.",
    outcome: "Live DTC + QR packaging system",
    constraint:
      "Physical packaging commits you to URLs that must not rot; payments and trust UX are first-class.",
    decisions: [
      "Separate marketing site concerns from durable QR destinations",
      "Design for scan → trust → purchase flow",
      "Keep brand + commerce in one accountable build",
    ],
    stack: ["Shopify", "QR architecture", "PK payments"],
    liveUrl: null,
    gallery: [],
    featured: true,
  },
  {
    slug: "ai-ops-automation",
    title: "AI-driven SDLC & ops automation",
    eyebrow: "AI",
    filter: "ai",
    summary:
      "Production-shaped automation: stakeholder notes into structured tasks, estimates, and QA artefacts — plus agent/chat systems for real workflows.",
    outcome:
      "Internal delivery automation with measured setup-time reduction (employer context) · agent prototypes for meetings and teaching",
    constraint:
      "Employer IP stays anonymized publicly; what transfers is the pattern — scoped agents with acceptance criteria.",
    decisions: [
      "Automate the boring handoffs first (notes → tickets → tests)",
      "Prefer retainable systems over one-off demos",
      "Ship with human review loops where risk is high",
    ],
    stack: ["LLM agents", "Jira", "Workflow automation"],
    liveUrl: null,
    gallery: [],
    featured: true,
  },
  {
    slug: "edtech-delivery",
    title: "EdTech platforms & educational games",
    eyebrow: "EdTech",
    filter: "edtech",
    summary:
      "Delivery leadership and builds across educational products — multi-tenant campus systems, teacher ops, and shipped client games (US/DE) plus HTML5 interactive pipelines.",
    outcome:
      "Enterprise EdTech delivery at ARVO / Punjab Group · client Unity titles · interactive factories",
    constraint:
      "Institutional buyers care about reliability and rollout — not pitch decks.",
    decisions: [
      "Lead with delivery predictability for multi-team products",
      "Keep games as vertical proof of interactive depth",
      "Separate commercial offers from EdTech case proof",
    ],
    stack: ["EdTech", "Unity", "Multi-tenant CMS"],
    liveUrl: null,
    gallery: [],
    featured: false,
  },
];

export const FILTERS = [
  { id: "all", label: "All" },
  { id: "commerce", label: "Commerce" },
  { id: "ai", label: "AI" },
  { id: "edtech", label: "EdTech" },
  { id: "apps", label: "Apps" },
];

export function getCaseStudy(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug) || null;
}
