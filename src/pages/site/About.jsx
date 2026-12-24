import { SITE } from "../../data/siteData";
import { Closing } from "../../components/site/Bits";

export default function About() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="max-w-3xl text-4xl md:text-6xl">Hi, I'm Adeel</h1>
        <div className="mt-8 grid gap-12 md:grid-cols-[1.9fr_1fr] md:gap-16">
          <div className="max-w-2xl space-y-5 text-lg">
            <p className="text-xl md:text-2xl">
              Engineering manager by day, builder by night. BuildWithAD is just me, so the person you
              write to is the person who does the work.
            </p>
            <p>
              I started in 2019 with Android apps, then spent years on AR, VR and games in Unity.
              Games teach you quickly that people will tap the one thing you didn't test.
            </p>
            <p>
              Later I moved into leading teams, and these days I manage engineers. I never stopped
              building, though. Evenings go into web and mobile apps, including two health products of
              my own.
            </p>
            <p>
              Lately I spend a lot of that time on apps that were built with AI. I use the same tools
              myself and I like them. They're great at getting you to a demo. The part after that is
              where I'm useful.
            </p>
          </div>
          <dl className="space-y-5">
            <div>
              <dt className="font-semibold">Based in</dt>
              <dd className="text-ink-muted">{SITE.location}, working remotely</dd>
            </div>
            <div>
              <dt className="font-semibold">Day job</dt>
              <dd className="text-ink-muted">Associate Engineering Manager at ARVO</dd>
            </div>
            <div>
              <dt className="font-semibold">Studied</dt>
              <dd className="text-ink-muted">Computer Science, GCU Lahore</dd>
            </div>
            <div>
              <dt className="font-semibold">I build with</dt>
              <dd className="text-ink-muted">
                React, Next.js, TypeScript, Swift, Kotlin, Expo, Postgres, Shopify and Unity
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Elsewhere</dt>
              <dd>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
      <Closing />
    </>
  );
}
