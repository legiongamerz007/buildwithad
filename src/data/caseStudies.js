/** Case studies. Every claim here should be checkable in the project itself. */
export const CASE_STUDIES = [
  {
    slug: "ai-app-rescue",
    title: "Getting an AI-built app through real use",
    label: "Client project, kept anonymous",
    summary:
      "A live-video AI product, mostly generated with an AI app builder. It looked finished. Then people started using it.",
    facts: [
      ["My part", "Fixes, billing, performance, mobile, deployment"],
      ["Size", "About 360 changes in nine weeks"],
      ["Built with", "React, TypeScript, Postgres, live video and voice APIs"],
    ],
    sections: [
      {
        title: "The problem",
        text: "The screens were there and the demo worked. Under real use, sessions got stuck, the home screen could go blank and a retry could open a second paid video room.",
      },
      {
        title: "What I did",
        text: "I worked through it one failure at a time: find the cause, fix it, then test it. I also set up plans and credits, capped the costly media calls per member, and moved the server code next to the database to cut waiting.",
      },
      {
        title: "What I'd tell another founder",
        text: "You probably don't need a rewrite. Most of the trouble sits in the gaps between services: retries, timeouts and payments. Start there.",
      },
    ],
    showFixes: true,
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
