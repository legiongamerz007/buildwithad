import { AT_WORK, ROLES, SKILL_SETS } from "../../data/career";
import { SITE } from "../../data/siteData";
import { Closing } from "../../components/site/Bits";

export default function Experience() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="max-w-4xl text-4xl md:text-6xl">I manage engineers, run projects and write code</h1>
        <p className="mt-6 max-w-2xl text-xl text-ink-muted">
          About ten years in software, the last four leading engineers. I know what the work feels like
          from each seat, so I can plan it honestly and help when it gets hard.
        </p>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn mt-8">
          See my LinkedIn
        </a>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {SKILL_SETS.map((s) => (
            <section key={s.title} className="border-t-4 border-accent pt-5">
              <h2 className="text-2xl">{s.title}</h2>
              <p className="mt-3 text-lg">{s.text}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-muted marker:text-accent">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="site-shell">
          <h2 className="text-3xl md:text-4xl">Where I've worked</h2>
          <ol className="mt-10">
            {ROLES.map((r) => (
              <li
                key={r.role}
                className="grid gap-4 border-t border-ink py-9 md:grid-cols-[1fr_1.7fr] md:gap-16"
              >
                <div>
                  <h3 className="text-xl">{r.role}</h3>
                  <p className="mt-2">{r.company}</p>
                  <p className="text-ink-muted">{r.dates}</p>
                </div>
                <div>
                  <p className="text-lg">{r.text}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-muted marker:text-accent">
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="site-shell py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl">What my team and I build at ARVO</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">
          Software for schools and colleges. This is team work, and the screens show sample data.
        </p>
        <ul className="mt-10 grid gap-x-12 gap-y-14 md:grid-cols-2">
          {AT_WORK.map((p) => (
            <li key={p.name}>
              {p.image && (
                <div className="visual mb-6">
                  <img src={p.image.src} alt={p.image.alt} width="1200" height="750" loading="lazy" />
                </div>
              )}
              <h3 className="text-xl">{p.name}</h3>
              <p className="mt-3 text-ink-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-shell grid gap-8 border-t border-rule py-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-xl">Education</h2>
          <p className="mt-3">BS Computer Science</p>
          <p className="text-ink-muted">Government College University, Lahore, 2014 to 2018</p>
        </div>
        <div>
          <h2 className="text-xl">Languages</h2>
          <p className="mt-3">English and Urdu</p>
        </div>
      </section>

      <Closing
        title="Have a team that needs a steady lead?"
        text="Tell me what they're building and where it gets stuck. I'm happy to talk it through."
        action="Get in touch"
      />
    </>
  );
}
