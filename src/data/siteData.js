import { LINKEDIN_PROFILE } from "./linkedinProfile.js";

export const SITE = {
  brand: "BuildWithAD",
  founder: LINKEDIN_PROFILE.fullName,
  location: "Lahore, Pakistan",
  email: LINKEDIN_PROFILE.email,
  phone: LINKEDIN_PROFILE.phone,
  linkedin: LINKEDIN_PROFILE.linkedinUrl,
  github: "https://github.com/legiongamerz007",
};

/** Real problems from one anonymised client project. Keep the client unnamed. */
export const FIXES = [
  {
    where: "Recording an answer",
    before: "Stopped at the first long pause",
    after: "Keeps the whole answer",
  },
  {
    where: "Starting a video call",
    before: "Could open a second paid room",
    after: "Opens one room, once",
  },
  {
    where: "Opening the home screen",
    before: "Could stay blank when profile data was slow",
    after: "Loads first, fills in the profile after",
  },
  {
    where: "Using plan credits",
    before: "Showed zero and locked the Start button",
    after: "Shows the right balance",
  },
];

export const SERVICES = [
  {
    id: "rescue",
    title: "Fix and launch an AI-built app",
    summary:
      "You built it with Lovable, Cursor, Bolt or something similar, and now it breaks in ways you can't prompt your way out of.",
    includes: [
      "Crashes, blank screens and stuck states",
      "Sign-in, payments and webhooks",
      "Slow pages and runaway API costs",
      "Hosting, domains and a deploy you can repeat",
    ],
    start: "Send me the link and the bug that annoys you most.",
  },
  {
    id: "build",
    title: "Build a web or mobile app",
    summary:
      "You have a clear idea and need someone to build the first real version, on the web, iOS, Android or all three.",
    includes: [
      "Web apps in Next.js and React",
      "Native iOS and Android, or one shared Expo app",
      "The API, database and admin screens behind them",
      "Everything handed over in your own accounts",
    ],
    start: "Send me a paragraph, a sketch or a Figma link.",
  },
  {
    id: "automate",
    title: "Automate a repetitive job",
    summary:
      "Your team copies the same things between the same tools every week, and you'd like that to stop.",
    includes: [
      "Notes and forms turned into tasks or records",
      "Assistants that answer from your own documents",
      "Connections between your store, CRM and inbox",
      "A person approves anything risky",
    ],
    start: "Describe the job as you'd explain it to a new hire.",
  },
];

export const STEPS = [
  {
    title: "You show me",
    text: "A link, a repo or a screen recording. I look before I say anything about cost.",
  },
  {
    title: "I write it down",
    text: "What I'll do, what I won't, the price and the date. You agree before I start.",
  },
  {
    title: "You see it early",
    text: "You get working versions to click through as I go, so nothing is a surprise at the end.",
  },
  {
    title: "You keep it all",
    text: "Code, accounts and notes stay yours, written so another developer can pick them up.",
  },
];

/** Only stores that were online when last checked (24 Dec 2026). */
export const STORES = [
  {
    name: "Briggs & Olive",
    note: "Home decor, US",
    url: "https://briggsandolive.com/",
    image: "/assets/work/store-briggs-olive.jpg",
  },
  {
    name: "Beatface Cosmetics",
    note: "Beauty, UK",
    url: "https://www.beatfacecosmetics.co.uk/",
    image: "/assets/work/store-beatface.jpg",
  },
  {
    name: "D. KAZmetics",
    note: "Beauty, US",
    url: "https://dkazmetics.com/",
    image: "/assets/work/store-dkazmetics.jpg",
  },
];
