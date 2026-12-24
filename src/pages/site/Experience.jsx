import { AT_WORK, ROLES, SKILL_SETS } from "../../data/career";
import { SITE } from "../../data/siteData";
import { Band, Closing } from "../../components/site/Bits";

export default function Experience() {
  return (
    <>
      <Band title="Three jobs, one person">
        <p>
          I manage engineers, run projects and write code. Ten years in software, the last four leading
          teams.
        </p>
        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn mt-6">
          See my LinkedIn
        </a>
      </Band>

      <div className="site-shell section">
        {SKILL_SETS.map((s) => (
          <section key={s.title} className="skill-row">
            <div>
              <h2 className="section-title">{s.title}</h2>
              <p className="mt-3 max-w-sm text-lg">{s.text}</p>
            </div>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section id="arvo" className="dark-section">
        <div className="site-shell section">
          <h2 className="section-title">What my team and I build at ARVO</h2>
          <p className="mt-4 max-w-xl text-lg opacity-80">
            Software for schools and colleges. This is team work, and the screens show sample data.
          </p>
          <div className="arvo-grid mt-10">
            {AT_WORK.map((p) => (
              <div key={p.name}>
                {p.image && (
                  <img src={p.image.src} alt={p.image.alt} width="1200" height="750" loading="lazy" className="mb-5 w-full rounded-lg" />
                )}
                <h3 className="text-xl">{p.name}</h3>
                <p className="mt-2 opacity-80">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-shell section">
        <h2 className="section-title">Where I've worked</h2>
        <ol className="career mt-10">
          {ROLES.map((r) => (
            <li key={r.role}>
              <h3 className="text-2xl">{r.role}</h3>
              <p className="mt-1">
                {r.company}. <span className="text-ink-muted">{r.dates}</span>
              </p>
              <p className="mt-4 max-w-2xl text-lg">{r.text}</p>
              <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
          <li>
            <h3 className="text-2xl">BS Computer Science</h3>
            <p className="mt-1">
              Government College University, Lahore. <span className="text-ink-muted">2014 to 2018</span>
            </p>
          </li>
        </ol>
      </section>

      <Closing
        title="Need a steady lead?"
        text="Tell me what the team is building and where it gets stuck."
        action="Get in touch"
      />
    </>
  );
}
