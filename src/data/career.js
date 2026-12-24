/** Career facts, taken from Adeel's CV (Nov 2026) and LinkedIn. Keep all three in step. */

export const SKILL_SETS = [
  {
    title: "Engineering manager",
    text: "I look after the people and the standard of the work.",
    points: [
      "One-to-ones, performance reviews and career plans",
      "Interviewing engineers and getting new hires settled",
      "Standards for specs, code review, testing and releases",
      "Mentoring engineers towards their next level",
    ],
  },
  {
    title: "Technical project manager",
    text: "I look after the plan, the risks and the promises we make.",
    points: [
      "Scope, estimates, timelines and budgets",
      "Roadmaps broken into sprints a team can finish",
      "Client calls, with risks raised early",
      "Large integrations, from first requirements to release",
    ],
  },
  {
    title: "Developer",
    text: "I stay close enough to the code to design it, review it and fix it.",
    points: [
      "System design, microservices and multi-tenant products",
      "React, Next.js, TypeScript, .NET, Python and FastAPI",
      "iOS, Android, Unity and AR",
      "AI agents, model integrations and automated testing",
    ],
  },
];

export const ROLES = [
  {
    role: "Associate Engineering Manager",
    company: "ARVO, Punjab Group",
    dates: "August 2023 to now",
    short: "2023 to now",
    text: "I manage engineers across frontend, backend, .NET and Python, and still do a good part of the system design.",
    points: [
      "Plan the roadmap with product owners and turn it into sprints the team can deliver",
      "Hold one-to-ones, run performance reviews, interview candidates and onboard new hires",
      "Brought AI into how the team plans, tests and ships",
      "Wrote the team's standards for specs, code review, quality and releases",
    ],
  },
  {
    role: "Technical Project Manager",
    company: "Tower Tech",
    dates: "August 2023 to December 2025, alongside ARVO",
    short: "2023 to 2025",
    text: "I started as project lead and moved into technical project management, running mobile and game projects for clients.",
    points: [
      "Led a team of more than eight engineers, designers and testers",
      "Owned scope, budget, quality and client communication",
      "Oversaw bringing over 1,000 mobile games into large client apps",
    ],
  },
  {
    role: "Senior Software Engineer, then Lead Engineer",
    company: "Tkxel",
    dates: "January 2022 to July 2023",
    short: "2022 to 2023",
    text: "I was promoted to lead in under a year and took the team through a product launch.",
    points: [
      "Led engineering on a VR app that reached more than 10,000 active users",
      "Planned the backlog, managed dependencies between teams and mentored junior engineers",
    ],
  },
  {
    role: "Software Engineer",
    company: "Broadstone, Study Smart and several game studios",
    dates: "2016 to early 2022",
    short: "2016 to 2022",
    text: "Where I learned to ship. I built AR apps, Android learning apps, and multiplayer, 3D and casual games.",
    points: ["Took apps through testing, ads, in-app purchases and store release"],
  },
];

/**
 * ARVO work, shown with permission and always as part of a team.
 * Screenshots must use demo data only: no real students, staff, schools or live systems.
 */
export const AT_WORK = [
  {
    name: "AI agents that help ship software",
    text: "They turn requests into user stories and test cases, then check the finished work in a real browser. I brought the idea into daily use, and I step in on reliability so jobs don't sit stuck.",
    image: {
      src: "/assets/work/arvo-agents.jpg",
      alt: "Workflow diagram of AI agents turning a request into a finished user story",
    },
  },
  {
    name: "AI exam checking",
    text: "Scanned answer sheets are marked against the teacher's scheme, and a teacher has the final say. I shape the flow with the team and build parts of it.",
    image: {
      src: "/assets/work/arvo-exam.jpg",
      alt: "Marking screen with a sample physics answer and the AI's suggested mark, which the teacher can change",
    },
  },
  {
    name: "Notifications",
    text: "One place to set up in-app, push and email messages for different organizations, taken from first screens to a working web app.",
    image: {
      src: "/assets/work/arvo-notifications.jpg",
      alt: "First step of setting up a notification, choosing an organization",
    },
  },
  {
    name: "Campus management system",
    text: "Exams, fees, users and daily school work for many campuses, with each school's data kept apart. I lead its design and delivery with the team.",
  },
];

export const LEADERSHIP = [
  {
    title: "Make the work clear",
    text: "I turn a vague request into tasks people can finish, with an owner and an order.",
  },
  {
    title: "Find the blocker early",
    text: "A missing decision, a broken build, a nervous junior. Most delays start small and quiet.",
  },
  {
    title: "Step in when it helps",
    text: "I review, pair or take the ugly bug myself, then hand it back so the team keeps ownership.",
  },
  {
    title: "Tell people the truth",
    text: "Clients and managers hear about a problem while there's still time to choose what to do.",
  },
];
