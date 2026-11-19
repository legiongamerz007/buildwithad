import { Link } from "react-router-dom";
import { SITE, TECH_STACK } from "../../data/siteData";
import { LINKEDIN_PROFILE } from "../../data/linkedinProfile";

export default function About() {
  return (
    <div className="site-shell py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">About</p>
      <h1 className="display-lower text-4xl md:text-5xl font-extrabold tracking-tight">
        {SITE.founder.toLowerCase()}
      </h1>
      <p className="mt-3 text-[var(--color-accent)] font-medium text-lg">{LINKEDIN_PROFILE.headline}</p>
      <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
        {LINKEDIN_PROFILE.location} · {SITE.employer}
      </p>

      <div className="mt-10 max-w-2xl space-y-5 text-[var(--color-ink-muted)] leading-relaxed">
        <p>
          LinkedIn industry labels lean gaming. That chapter is real — Unity client titles, educational
          interactives, large-scale game integrations — but it is not the whole practice.
        </p>
        <p>
          BuildWithAD is the client-facing studio: Shopify commerce systems, AI ops automation, and
          fixed-scope product MVPs for teams that need senior shipping without agency theater. Day job:
          Associate Engineering Manager at ARVO (Punjab Group), leading EdTech and product delivery.
        </p>
        <p>
          {LINKEDIN_PROFILE.summaryShort}
        </p>
      </div>

      <section className="mt-14">
        <h2 className="display-lower text-2xl font-extrabold tracking-tight">experience</h2>
        <ul className="mt-6 divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
          {LINKEDIN_PROFILE.experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="py-6 grid md:grid-cols-[1fr_auto] gap-2">
              <div>
                <h3 className="font-extrabold text-lg tracking-tight">{job.role}</h3>
                <p className="text-[var(--color-accent)] text-sm font-medium mt-0.5">{job.company}</p>
                <ul className="mt-3 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-[var(--color-ink-muted)] font-mono md:text-right whitespace-nowrap">
                {job.period}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="display-lower text-2xl font-extrabold tracking-tight">education</h2>
          {LINKEDIN_PROFILE.education.map((edu) => (
            <div key={edu.school} className="mt-4 border border-[var(--color-rule)] p-5">
              <p className="font-extrabold">{edu.degree}</p>
              <p className="text-[var(--color-accent)] text-sm mt-1">{edu.school}</p>
              <p className="text-xs text-[var(--color-ink-muted)] mt-2">
                {edu.period} · {edu.location}
              </p>
            </div>
          ))}
        </div>
        <div>
          <h2 className="display-lower text-2xl font-extrabold tracking-tight">tools in use</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {TECH_STACK.map((t) => (
              <li
                key={t}
                className="text-xs border border-[var(--color-rule)] px-2.5 py-1.5 text-[var(--color-ink-muted)]"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          to="/contact"
          className="inline-flex px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold"
        >
          Book a scoped call
        </Link>
        <a
          href={SITE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex px-5 py-3 border border-[var(--color-ink)] font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          LinkedIn profile
        </a>
      </div>
    </div>
  );
}
