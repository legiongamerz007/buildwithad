import { CASE_STUDIES } from "./caseStudies.js";

/**
 * Everything on the Work page. Say plainly how far each project got.
 * who:  work (day job) | client | own
 * tags: web | mobile | games | stores | ai
 * band: the project's own colour, also used at the top of its page
 */
const W = "/assets/work";

export const PROJECTS = [
  {
    id: "interview-savvy",
    name: "Interview Savvy",
    who: "client",
    tags: ["web", "ai"],
    status: "Live",
    text: "Practise job interviews out loud with an AI coach on video.",
    img: `${W}/interview-savvy.jpg`,
    band: "#2b1436",
    dark: true,
  },
  {
    id: "zagline",
    name: "Zagline",
    who: "own",
    tags: ["games", "mobile"],
    status: "Not released yet",
    text: "Hold to fly, let go to dive. A one-button game for web, iOS and Android.",
    video: `${W}/zagline.mp4`,
    img: `${W}/zagline.jpg`,
    band: "#17102f",
    dark: true,
  },
  {
    id: "desicoach",
    name: "DesiCoach",
    who: "own",
    tags: ["mobile", "web"],
    status: "Working demo",
    text: "Desi meal plans for nutritionists and their clients. On iOS and web, with Android on the way.",
    video: `${W}/desicoach.mp4`,
    img: `${W}/desicoach.jpg`,
    phone: true,
    band: "#ecd3e2",
  },
  {
    id: "arvo-exam",
    name: "AI exam checking",
    who: "work",
    tags: ["ai", "web"],
    status: "ARVO, team project",
    text: "AI suggests a mark for each answer. The teacher decides.",
    img: `${W}/arvo-exam.jpg`,
    band: "#cfebe7",
    href: "/experience#arvo",
  },
  {
    id: "mj-optima",
    name: "MJ Optima Run",
    who: "client",
    tags: ["games", "mobile"],
    status: "On the App Store",
    text: "A platform game for a scaffolding company in Germany.",
    img: `${W}/mj-optima.jpg`,
    band: "#1d4a36",
    dark: true,
    url: "https://apps.apple.com/de/app/mj-optima-run/id6450277190",
  },
  {
    id: "nexabelle-pharma",
    name: "Nexabelle Pharma",
    who: "client",
    tags: ["stores", "web", "mobile"],
    status: "Live",
    text: "A skincare store, plus iOS and Android apps for its sales team.",
    img: `${W}/nexabelle.jpg`,
    band: "#c4ebe2",
  },
  {
    id: "arrow-painter",
    name: "Arrow Painter",
    who: "own",
    tags: ["games", "mobile"],
    status: "Not released yet",
    text: "Send arrows flying to paint a hidden critter. Web, iOS and Android.",
    video: `${W}/arrow-painter.mp4`,
    img: `${W}/arrow-painter.jpg`,
    band: "#f3e6d0",
  },
  {
    id: "meeting-agent",
    name: "Meeting Agent",
    who: "own",
    tags: ["ai", "web"],
    status: "Working prototype",
    text: "Follows English, Urdu and Punjabi in one meeting, then writes the minutes.",
    img: `${W}/meeting-agent.jpg`,
    band: "#1a2030",
    dark: true,
  },
  {
    id: "arvo-agents",
    name: "AI agents for software teams",
    who: "work",
    tags: ["ai", "web"],
    status: "ARVO, team project",
    text: "Turn a request into user stories and test cases, then check the result.",
    img: `${W}/arvo-agents.jpg`,
    band: "#dfe7f5",
    href: "/experience#arvo",
  },
  {
    id: "glycorange",
    name: "GlycoRange",
    who: "own",
    tags: ["web", "mobile"],
    status: "Live on web",
    text: "A free glucose log that works offline, in English and Urdu.",
    img: `${W}/glycorange.jpg`,
    band: "#0c2f2d",
    dark: true,
  },
  {
    id: "ballast",
    name: "Ballast",
    who: "own",
    tags: ["games"],
    status: "Prototype",
    text: "Load the barge without tipping it over.",
    img: `${W}/ballast.jpg`,
    band: "#10283a",
    dark: true,
  },
  {
    id: "arvo-notifications",
    name: "Notification hub",
    who: "work",
    tags: ["web"],
    status: "ARVO, team project",
    text: "Set up in-app, push and email messages in one place.",
    img: `${W}/arvo-notifications.jpg`,
    band: "#cfebe7",
    href: "/experience#arvo",
  },
  {
    id: "grainimals",
    name: "Grainimals",
    who: "own",
    tags: ["games"],
    status: "Prototype",
    text: "Pour coloured sand to fill a critter and wake it up.",
    img: `${W}/grainimals.jpg`,
    band: "#ffe0b5",
  },
  {
    id: "mathnopoly",
    name: "Mathnopoly",
    who: "client",
    tags: ["games"],
    status: "Unity game, US",
    text: "A maths game for a US team.",
    img: `${W}/mathnopoly.jpg`,
    band: "#e3edf6",
  },
  ...[
    ["desantis", "De Santis Jewelry", "Jewellery, US", "https://desantisjewelry.com"],
    ["briggs-olive", "Briggs & Olive", "Home decor, US", "https://briggsandolive.com/"],
    ["beatface", "Beatface Cosmetics", "Beauty, UK", "https://www.beatfacecosmetics.co.uk/"],
    ["finest-flowers", "Finest Flowers", "Flowers, US", "https://finestflowers.com"],
    ["save-earth", "Save Earth", "Eco laundry, UK", "https://save-earth.co.uk"],
    ["dkazmetics", "D. KAZmetics", "Beauty, US", "https://dkazmetics.com/"],
    ["fit-pickler", "The Fit Pickler", "Sportswear, US", "https://thefitpicklerstore.com"],
  ].map(([id, name, text, url]) => ({
    id: `store-${id}`,
    name,
    who: "client",
    tags: ["stores"],
    status: "Shopify store",
    text,
    img: `${W}/store-${id}.jpg`,
    band: "#eceef1",
    url,
  })),
];

/** Real projects with nothing good to show yet. */
export const MORE_PROJECTS = [
  { name: "Campus management system", who: "work", tags: ["web"], text: "Exams, fees and daily school work for many campuses. ARVO, team project." },
  { name: "Learning console", who: "work", tags: ["web"], text: "Books, training and progress for schools. ARVO, team project." },
  { name: "Web games dashboard", who: "work", tags: ["web", "games"], text: "One place to host and manage browser games. ARVO, team project." },
  { name: "Hauz", who: "own", tags: ["mobile"], text: "Water tank monitor with its own sensor board. Prototype." },
  { name: "ScanEdit", who: "own", tags: ["web"], text: "QR codes you can point somewhere new after printing. Prototype." },
  { name: "Home network dashboard", who: "own", tags: ["web"], text: "Finds and names every device on the Wi-Fi. I use it at home." },
  { name: "Talking 3D avatar", who: "own", tags: ["ai", "web"], text: "Speaks with an AI voice and moves its lips in time. Experiment." },
  { name: "Refreshly", who: "own", tags: ["web"], text: "Browser extension that refreshes pages on a schedule." },
  { name: "Eleven small browser games", who: "own", tags: ["games"], text: "Puzzles about ink, gravity, fossils and balance. Prototypes." },
];

export const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "work", label: "Day job" },
  { id: "client", label: "Clients" },
  { id: "own", label: "My own" },
  { id: "mobile", label: "Mobile apps" },
  { id: "games", label: "Games" },
  { id: "stores", label: "Stores" },
  { id: "ai", label: "AI" },
];

export const WHO = { work: "Day job", client: "Client", own: "My own" };

export const matches = (p, f) => f === "all" || p.who === f || p.tags.includes(f);

export const getProject = (id) => PROJECTS.find((p) => p.id === id);

export const hasPage = (id) => CASE_STUDIES.some((c) => c.slug === id);
