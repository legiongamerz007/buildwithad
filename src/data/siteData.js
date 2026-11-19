/** BuildWithAD — market-positioned site content (Nov 2026 research) */
import { LINKEDIN_PROFILE } from "./linkedinProfile";

export const SITE = {
  brand: "BuildWithAD",
  founder: LINKEDIN_PROFILE.fullName,
  role: LINKEDIN_PROFILE.headline,
  location: LINKEDIN_PROFILE.location,
  email: LINKEDIN_PROFILE.email,
  phone: LINKEDIN_PROFILE.phone,
  linkedin: LINKEDIN_PROFILE.linkedinUrl,
  github: "https://github.com/legiongamerz007",
  employer: "ARVO (Punjab Group)",
  tagline:
    "Production Shopify and AI systems for DTC and product teams — revenue, automation, reliability.",
  heroLead:
    "I build production Shopify and AI systems for DTC and product teams so they ship revenue, automation, and reliability — not demos.",
  heroSub:
    "Commerce · AI ops · product MVPs. Led by Adeel Ahmad — Associate Engineering Manager by day, studio lead by night. EdTech and interactive work sit as proof, not the pitch.",
  ctaPrimary: "Book a scoped call",
  ctaSecondary: "See selected work",
};

/** Three core offers + selective fourth — research floors */
export const OFFERS = [
  {
    id: "shopify",
    flagship: true,
    title: "Shopify & commerce systems",
    bestFor:
      "US/UK DTC brands that outgrew templates — conversion UX, apps, speed, and a senior builder who stays accountable.",
    includes: [
      "Theme customization hybrid (not throwaway theme installs)",
      "Checkout, apps, and ops integrations",
      "Performance, mobile UX, and handoff docs",
      "Optional fractional retainer after launch",
    ],
    timeline: "Typically 2–6 weeks scoped",
    price: "From $4,500",
    retainer: "Retainers from $2,000/mo",
  },
  {
    id: "ai",
    flagship: false,
    title: "AI ops & automation",
    bestFor:
      "Ops and product teams who need agents, support bots, or CRM/Shopify pipelines that run in production — not slideware.",
    includes: [
      "Scoped agents, RAG/FAQ, WhatsApp or voice flows",
      "Jira / CRM / Shopify workflow automation",
      "Build + retainer so systems stay owned",
      "Clear acceptance criteria before kickoff",
    ],
    timeline: "Kickoff build usually 2–5 weeks",
    price: "From $3,000 kickoff",
    retainer: "Retainers from $1,500/mo",
  },
  {
    id: "mvp",
    flagship: false,
    title: "Product / Next.js MVP",
    bestFor:
      "Founders who need a fixed-scope launch: auth, data, deploy, and a first usable product — not endless discovery.",
    includes: [
      "Scoped PRD → shippable web product",
      "Next.js / React Native when mobile matters",
      "Hosting on Vercel, Fly.io, or similar",
      "Handoff + 30-day bug window",
    ],
    timeline: "Usually 4–8 weeks fixed scope",
    price: "From $6,000",
    retainer: null,
  },
  {
    id: "fractional",
    flagship: false,
    selective: true,
    title: "Fractional delivery leadership",
    bestFor:
      "Startups that need engineering accountability without a full-time hire — planning, mentoring, shipping cadence.",
    includes: [
      "Sprint / delivery rhythm with your team",
      "Architecture reviews and risk calls",
      "Direct access — no account managers",
    ],
    timeline: "Retainer only",
    price: "Scoped retainer",
    retainer: null,
  },
];

export const PROOF_TAGS = [
  "Shopify",
  "AI agents",
  "Next.js",
  "EdTech",
  "React Native",
  "Unity",
  "Automation",
];

export const TECH_STACK = [
  "Shopify / Liquid",
  "Next.js",
  "TypeScript",
  "React Native",
  "Node.js",
  "OpenAI / Groq",
  "Unity",
  "Vercel",
  "Fly.io",
  "Jira",
];
