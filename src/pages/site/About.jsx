import { LEADERSHIP } from "../../data/career";
import { SITE } from "../../data/siteData";
import { ButtonLink, Closing } from "../../components/site/Bits";

export default function About() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="max-w-3xl text-4xl md:text-6xl">Hi, I'm Adeel</h1>
        <div className="mt-8 grid gap-12 md:grid-cols-[1.9fr_1fr] md:gap-16">
          <div className="max-w-2xl space-y-5 text-lg">
            <p className="text-xl md:text-2xl">
              I'm an engineering manager who still builds. My job is to make sure nothing stays stuck:
              not the project, not the team and not the bug everyone is avoiding.
            </p>
            <p>
              I started in 2016 making games, then moved through Android, AR and VR. Games teach you
              quickly that people will tap the one thing you didn't test. From there I became a lead
              engineer, then a technical project manager, and now I manage engineers.
            </p>
            <p>
              I kept coding the whole way, because it makes me better at leading. I can tell a hard
              problem from an unclear one, and I don't ask people for dates I wouldn't accept myself.
            </p>
            <p>
              BuildWithAD is what I do outside that job. Here it's just me, so you get the manager who
              plans the work and the engineer who does it. Lately that's often apps built with AI: great
              at reaching a demo, less great at what comes after.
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

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="site-shell">
          <h2 className="text-3xl md:text-4xl">How I keep work moving</h2>
          <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {LEADERSHIP.map((l) => (
              <li key={l.title}>
                <h3 className="text-xl">{l.title}</h3>
                <p className="mt-3 text-ink-muted">{l.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-12">
            <ButtonLink to="/experience">See my experience</ButtonLink>
          </div>
        </div>
      </section>
      <Closing />
    </>
  );
}
