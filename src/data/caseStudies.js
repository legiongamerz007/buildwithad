/** Case studies. Every claim here should be checkable in the project itself. */
export const CASE_STUDIES = [
  {
    slug: "interview-savvy",
    title: "Interview Savvy",
    label: "Client project, live. Shown with permission.",
    summary:
      "People rehearse job interviews out loud with an AI coach on video, then see what to work on next. I joined to get it ready for real members.",
    liveUrl: "https://interviewsavvy.ai",
    image: { src: "/assets/work/interview-savvy.jpg", alt: "Interview Savvy home page" },
    facts: [
      ["My part", "Product features, billing, reliability, mobile and launch"],
      ["Team", "The client, another developer and me"],
      ["Built with", "React, TypeScript, Postgres, live video and voice AI"],
    ],
    sections: [
      {
        title: "The job",
        text: "Live video, voice, scoring, payments and bookings all have to work together while someone is nervous and talking. If one part stalls, the practice is ruined.",
      },
      {
        title: "What I worked on",
        text: "Video coaching sessions, plans and credits, bookings that join Google Meet, text messages, and reports for organizations. Plus a lot of the quiet work: retries, clear error messages, faster pages and phone layouts.",
      },
      {
        title: "What I'd tell another founder",
        text: "You probably don't need a rewrite. Most trouble sits in the gaps between services: retries, timeouts and payments. Start there.",
      },
    ],
  },
  {
    slug: "desicoach",
    title: "DesiCoach",
    label: "My own product, in demo",
    summary:
      "Nutritionists build a week of desi meals. Their clients follow it, tick it off and ask about the dawat on Saturday.",
    facts: [
      ["My part", "Everything: product, design, web, iOS, Android, API"],
      ["Status", "Working demo on web and iOS. Android is catching up."],
      ["Built with", "Next.js, Postgres, SwiftUI, Kotlin with Jetpack Compose"],
    ],
    phones: [
      { src: "/assets/work/desicoach-client.jpg", alt: "DesiCoach client app showing today's meals and calories" },
      { src: "/assets/work/desicoach-coach.jpg", alt: "DesiCoach nutritionist app showing active clients and a to-do list" },
    ],
    morePhones: [
      { src: "/assets/work/desicoach-plan.jpg", alt: "DesiCoach weekly meal plan" },
      { src: "/assets/work/desicoach-builder.jpg", alt: "DesiCoach plan builder for nutritionists" },
    ],
    sections: [
      {
        title: "The problem",
        text: "Many diet tools assume oats and chicken breast. Here, lunch is pulao, payment is JazzCash, and the plan lives in a chat thread.",
      },
      {
        title: "What I built",
        text: "One product with a side for nutritionists and a side for clients. Coaches build plans from local dishes, confirm payments and chat. Clients see today's meals, log weight and water, and share the plan as a PDF.",
      },
      {
        title: "A choice I'm happy with",
        text: "The website uses the same API as the phone apps. Anything the web can do, the apps can do too, without building it twice on the server.",
      },
    ],
  },
  {
    slug: "meeting-agent",
    title: "Meeting Agent",
    label: "My own AI agent, working prototype",
    summary:
      "Put a phone in the middle of the table. It follows English, Urdu and Punjabi in the same conversation, and gives each person the minutes they need.",
    image: {
      src: "/assets/work/meeting-agent.jpg",
      alt: "Meeting Agent transcript of a sample meeting, with speakers named and Urdu shown with its English translation",
    },
    imageNote: "The meeting shown is a made-up sample.",
    facts: [
      ["My part", "Everything: product, design, AI and web app"],
      ["Status", "Working prototype for meetings in person"],
      ["Built with", "Next.js, Gemini or Claude, live speech to text, offline voice matching"],
    ],
    sections: [
      {
        title: "The problem",
        text: "Meetings in Lahore switch language halfway through a sentence. Most note takers lose the thread, and then everyone gets the same long summary that nobody reads.",
      },
      {
        title: "What I built",
        text: "The agent works out who is speaking, shows live captions, and keeps track of decisions, tasks, risks and open questions. It can read a photo of the whiteboard too. Afterwards, a developer gets developer notes and a manager gets dates.",
      },
      {
        title: "How I keep it honest",
        text: "Tasks can carry the person's original words, so you can check what was really said. The AI services can be swapped and compared on the same recording, so I'm not guessing which one is better.",
      },
    ],
  },
  {
    slug: "nexabelle-pharma",
    title: "Nexabelle Pharma",
    label: "Client project, live",
    summary:
      "A skincare store for Pakistan, with a code on every pack that customers scan to check it's genuine.",
    liveUrl: "https://nexabellepharma.com",
    image: { src: "/assets/work/nexabelle.jpg", alt: "Nexabelle Pharma online store home page" },
    facts: [
      ["My part", "Store, admin, API, iOS and Android staff apps"],
      ["Status", "Store is live"],
      ["Built with", "Next.js, Hono, Postgres, native iOS and Android"],
    ],
    sections: [
      {
        title: "The problem",
        text: "Once a code is printed on a box, you can't change it. The page behind it still has to work years later, even if the website moves.",
      },
      {
        title: "What I built",
        text: "Each printed code points to a permanent address, and the team chooses where it leads. Around that sits a custom store with cash on delivery, order tracking and an admin area.",
      },
      {
        title: "Behind the counter",
        text: "Staff have their own iOS and Android apps for invoices, customers and new-order alerts, with different access for each role.",
      },
    ],
  },
  {
    slug: "glycorange",
    title: "GlycoRange",
    label: "My own product, live on web",
    summary:
      "A free glucose log for people with type 2 diabetes or prediabetes. It works offline, in English and Urdu.",
    liveUrl: "https://www.glycorange.com",
    image: { src: "/assets/work/glycorange.jpg", alt: "GlycoRange home page with a glucose reading" },
    facts: [
      ["My part", "Everything: product, design, web, API, mobile"],
      ["Status", "Web is live. The mobile app is in progress."],
      ["Built with", "Next.js, Express, Expo"],
    ],
    sections: [
      {
        title: "The problem",
        text: "Someone checking their sugar before breakfast wants to type one number and move on. A sign-up wall or a weak connection is enough to make them stop.",
      },
      {
        title: "What I built",
        text: "A log that saves on the device first, with streaks, charts and time in range. Lab reports can be read with AI help, and the web app is fully available in Urdu.",
      },
      {
        title: "Where I drew the line",
        text: "It's a wellness tracker, not medical advice, and it says so.",
      },
    ],
  },
];

export function getCaseStudy(slug) {
  return CASE_STUDIES.find((c) => c.slug === slug) || null;
}
