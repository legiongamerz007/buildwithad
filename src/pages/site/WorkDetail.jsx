import { Link, useParams } from "react-router-dom";
import { getCaseStudy } from "../../data/caseStudies";

export default function WorkDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  if (!study) {
    return (
      <div className="site-shell py-20">
        <h1 className="text-3xl font-extrabold">Case study not found</h1>
        <Link to="/work" className="inline-block mt-4 text-[var(--color-accent)] font-semibold">
          ← Back to work
        </Link>
      </div>
    );
  }

  return (
    <article>
      <header className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
        <div className="site-shell py-12 md:py-16">
          <Link to="/work" className="text-sm text-[var(--color-ink-muted)] hover:text-[var(--color-accent)]">
            ← Work
          </Link>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
            {study.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl">
            {study.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-[var(--color-ink-muted)] leading-relaxed">
            {study.summary}
          </p>
          <p className="mt-6 text-base font-semibold max-w-2xl">{study.outcome}</p>
          {study.liveUrl && (
            <a
              href={study.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex mt-6 text-sm font-semibold text-[var(--color-accent)] hover:underline"
            >
              Visit live →
            </a>
          )}
        </div>
      </header>

      <div className="site-shell py-12 md:py-16 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-16">
        <aside className="space-y-8 md:sticky md:top-8 md:self-start">
          <div>
            <h2 className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {study.stack.map((s) => (
                <li
                  key={s}
                  className="text-xs border border-[var(--color-rule)] px-2 py-1 text-[var(--color-ink-muted)]"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
              Constraint
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {study.constraint}
            </p>
          </div>
        </aside>

        <div className="space-y-10">
          <section>
            <h2 className="display-lower text-2xl font-extrabold tracking-tight">decisions</h2>
            <ol className="mt-5 space-y-4">
              {study.decisions.map((d, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-[var(--color-accent)] font-extrabold tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="leading-relaxed">{d}</span>
                </li>
              ))}
            </ol>
          </section>

          {study.gallery?.length > 0 && (
            <section>
              <h2 className="display-lower text-2xl font-extrabold tracking-tight">live ui</h2>
              <div className="mt-5 grid sm:grid-cols-2 gap-3">
                {study.gallery.map((g) => (
                  <a
                    key={g.name}
                    href={g.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-[var(--color-rule)] overflow-hidden min-w-0 group"
                  >
                    <img
                      src={g.image}
                      alt={g.name}
                      className="aspect-[16/10] w-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="p-3 flex justify-between gap-2 text-sm">
                      <span className="font-medium group-hover:text-[var(--color-accent)]">
                        {g.name}
                      </span>
                      <span className="text-[var(--color-ink-muted)]">{g.region}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          <section className="border-t border-[var(--color-rule)] pt-8">
            <p className="text-[var(--color-ink-muted)]">Need something in this lane?</p>
            <Link
              to="/contact"
              className="inline-flex mt-4 px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold hover:bg-[var(--color-accent-hover)]"
            >
              Book a scoped call
            </Link>
          </section>
        </div>
      </div>
    </article>
  );
}
