import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES, FILTERS } from "../../data/caseStudies";
import { PORTFOLIO_PROJECTS } from "../../data/portfolioData";

export default function Work() {
  const [filter, setFilter] = useState("all");

  const studies = useMemo(
    () =>
      filter === "all"
        ? CASE_STUDIES
        : CASE_STUDIES.filter((c) => c.filter === filter),
    [filter]
  );

  const liveStores = PORTFOLIO_PROJECTS.filter(
    (p) => p.category === "shopify-store" && p.url && p.image
  ).slice(0, 12);

  return (
    <div className="site-shell py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">Work</p>
      <h1 className="display-lower text-4xl md:text-5xl font-extrabold tracking-tight">
        case studies & builds
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--color-ink-muted)] leading-relaxed">
        Outcome-first stories first. The Shopify gallery below is density of proof — open a case for decisions and context.
      </p>

      <div className="mt-8 flex flex-wrap gap-2 border-b border-[var(--color-rule)] pb-4">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`px-3 py-1.5 text-sm font-medium transition-colors ${
              filter === f.id
                ? "bg-[var(--color-accent)] text-[var(--color-paper)]"
                : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border border-[var(--color-rule)]"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="mt-2 divide-y divide-[var(--color-rule)]">
        {studies.map((study) => (
          <li key={study.slug}>
            <Link
              to={`/work/${study.slug}`}
              className="group grid md:grid-cols-[120px_1fr] gap-3 md:gap-8 py-7"
            >
              <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                {study.eyebrow}
              </span>
              <div>
                <h2 className="text-xl md:text-2xl font-extrabold tracking-tight group-hover:text-[var(--color-accent)] transition-colors">
                  {study.title}
                </h2>
                <p className="mt-2 text-[var(--color-ink-muted)] max-w-2xl leading-relaxed">
                  {study.summary}
                </p>
                <p className="mt-3 text-sm font-medium">{study.outcome}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {(filter === "all" || filter === "commerce") && (
        <section className="mt-16 pt-12 border-t border-[var(--color-rule)]">
          <h2 className="display-lower text-2xl font-extrabold tracking-tight">
            shopify gallery
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)] max-w-xl">
            Supporting proof — live storefronts and themes. Prefer the commerce case study for how engagements run.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveStores.map((p) => (
              <a
                key={p.slug}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-[var(--color-rule)] bg-[var(--color-paper)] min-w-0 overflow-hidden hover:border-[var(--color-accent)] transition-colors"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="aspect-[16/10] w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="p-4 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold truncate group-hover:text-[var(--color-accent)]">
                      {p.name}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)] mt-1">
                      {p.region} · {p.niche}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[var(--color-accent)] shrink-0">
                    Live ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
