import { CASE_STUDIES } from "./caseStudies.js";

/** Titles and descriptions, shared by the app and the static build. */
export const PAGES = {
  "/": {
    title: "BuildWithAD | I get AI-built apps ready for real users",
    description:
      "Adeel Ahmad fixes, finishes and launches web, iOS and Android apps for founders and small teams.",
  },
  "/work": {
    title: "Work | BuildWithAD",
    description: "Apps, stores and rescues by Adeel Ahmad, with what went wrong and what changed.",
  },
  "/services": {
    title: "Services | BuildWithAD",
    description: "Fix and launch an AI-built app, build a web or mobile app, or automate a repetitive job.",
  },
  "/about": {
    title: "About Adeel Ahmad | BuildWithAD",
    description: "Engineering manager by day, builder by night. Web, iOS, Android and games from Lahore.",
  },
  "/contact": {
    title: "Contact | BuildWithAD",
    description: "Tell Adeel what's broken or what you want built.",
  },
  ...Object.fromEntries(
    CASE_STUDIES.map((c) => [
      `/work/${c.slug}`,
      { title: `${c.title} | BuildWithAD`, description: c.summary },
    ])
  ),
};

/** Old addresses that may still be linked from elsewhere. */
export const REDIRECTS = {
  "/process": "/services",
  "/work/shopify-commerce": "/work",
  "/work/ai-ops-automation": "/work",
  "/work/edtech-delivery": "/work",
};
