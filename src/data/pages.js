import { CASE_STUDIES } from "./caseStudies.js";

/** Titles and descriptions, shared by the app and the static build. */
export const PAGES = {
  "/": {
    title: "Adeel Ahmad | Engineering manager who still builds",
    description:
      "Engineering manager in Lahore with ten years of apps, games, stores and AI tools. He leads teams, clears what's stuck and still writes code.",
  },
  "/work": {
    title: "Work | BuildWithAD",
    description: "Mobile apps, games, stores and AI tools by Adeel Ahmad, from his day job, his clients and his own ideas.",
  },
  "/experience": {
    title: "Experience | Adeel Ahmad, Engineering Manager",
    description:
      "Engineering manager, technical project manager and developer in Lahore. Ten years in software, four leading engineers.",
  },
  "/services": {
    title: "Services | BuildWithAD",
    description: "Fix and launch an AI-built app, build a new one, automate a repetitive job, or lead your development team.",
  },
  "/about": {
    title: "About Adeel Ahmad | BuildWithAD",
    description: "Engineering manager and hands-on builder in Lahore. How he leads teams and why he still codes.",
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
  "/work/ai-app-rescue": "/work",
  "/work/shopify-commerce": "/work",
  "/work/ai-ops-automation": "/work",
  "/work/edtech-delivery": "/work",
};
