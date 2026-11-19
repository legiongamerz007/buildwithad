import { Link } from "react-router-dom";
import { SITE, OFFERS, PROOF_TAGS } from "../../data/siteData";
import { CASE_STUDIES } from "../../data/caseStudies";
import { LINKEDIN_PROFILE } from "../../data/linkedinProfile";

const featured = CASE_STUDIES.filter((c) => c.featured).slice(0, 3);
const coreOffers = OFFERS.filter((o) => !o.selective);
const heroShots = CASE_STUDIES.find((c) => c.slug === "shopify-commerce")?.gallery?.slice(0, 4) || [];

export default function Home() {
  return (
    <>
      {/* Hero — brand + one outcome + one CTA + full-bleed work plane */}
      <section className="relative border-b border-[var(--color-rule)] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, color-mix(in oklch, var(--color-rule) 70%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--color-rule) 70%, transparent) 1px, transparent 1px)",
            backgroundSize: "calc(100% / 12) 48px",
          }}
          aria-hidden
        />
        <div className="site-shell relative pt-14 pb-10 md:pt-20 md:pb-14">
          <p className="fade-up text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-5">
            BuildWithAD · Lahore · remote worldwide
          </p>
          <h1 className="fade-up fade-up-delay-1 display-lower font-[family-name:var(--font-display)] text-[clamp(2.4rem,6vw,4.6rem)] font-extrabold tracking-tight max-w-4xl">
            buildwith<span className="text-[var(--color-accent)]">ad</span>
          </h1>
          <p className="fade-up fade-up-delay-2 mt-6 max-w-2xl text-lg md:text-xl text-[var(--color-ink)] leading-relaxed font-medium">
            {SITE.heroLead}
          </p>
          <p className="fade-up fade-up-delay-2 mt-4 max-w-xl text-[var(--color-ink-muted)] leading-relaxed">
            {SITE.heroSub}
          </p>
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              {SITE.ctaPrimary}
            </Link>
            <Link
              to="/work"
              className="inline-flex items-center px-5 py-3 border border-[var(--color-ink)] text-[var(--color-ink)] font-semibold hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
            >
              {SITE.ctaSecondary}
            </Link>
          </div>
          <div className="fade-up fade-up-delay-3 mt-8 flex flex-wrap gap-x-3 gap-y-2 text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
            {PROOF_TAGS.map((tag) => (
              <span key={tag} className="after:content-['·'] after:ml-3 last:after:content-none last:after:ml-0">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Full-bleed work plane */}
        <div className="border-t border-[var(--color-rule)] bg-[var(--color-paper-2)]">
          <div className="site-shell-wide py-4 md:py-5">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-3">
              Selected storefronts shipped
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
              {heroShots.map((shot) => (
                <a
                  key={shot.name}
                  href={shot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block min-w-0 overflow-hidden border border-[var(--color-rule)] bg-[var(--color-paper)]"
                >
                  <img
                    src={shot.image}
                    alt={shot.name}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="eager"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured work rows */}
      <section className="border-b border-[var(--color-rule)]">
        <div className="site-shell py-14 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
                Proof
              </p>
              <h2 className="display-lower text-3xl md:text-4xl font-extrabold tracking-tight">
                selected work
              </h2>
            </div>
            <Link to="/work" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
              View all work →
            </Link>
          </div>

          <ul className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
            {featured.map((study) => (
              <li key={study.slug}>
                <Link
                  to={`/work/${study.slug}`}
                  className="group grid md:grid-cols-[140px_1fr_auto] gap-3 md:gap-8 py-6 md:py-8 items-start"
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)] pt-1">
                    {study.eyebrow}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl md:text-2xl font-extrabold tracking-tight group-hover:text-[var(--color-accent)] transition-colors">
                      {study.title}
                    </h3>
                    <p className="mt-2 text-[var(--color-ink-muted)] max-w-2xl leading-relaxed">
                      {study.summary}
                    </p>
                    <p className="mt-3 text-sm font-medium text-[var(--color-ink)]">{study.outcome}</p>
                  </div>
                  <span className="text-sm font-semibold text-[var(--color-accent)] md:pt-1">
                    Case →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Three offers — list, not equal icon cards */}
      <section className="border-b border-[var(--color-rule)] bg-[var(--color-paper-2)]">
        <div className="site-shell py-14 md:py-20">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
            What I take on
          </p>
          <h2 className="display-lower text-3xl md:text-4xl font-extrabold tracking-tight max-w-xl">
            three productized offers
          </h2>
          <p className="mt-4 max-w-xl text-[var(--color-ink-muted)]">
            Clear floors. Fixed scope when possible. Games and EdTech show up in work — they are not competing homepage services.
          </p>

          <div className="mt-10 space-y-0 border border-[var(--color-rule)] bg-[var(--color-paper)]">
            {coreOffers.map((offer, i) => (
              <article
                key={offer.id}
                className={`grid md:grid-cols-[auto_1fr_auto] gap-4 md:gap-8 p-6 md:p-8 ${
                  i > 0 ? "border-t border-[var(--color-rule)]" : ""
                }`}
              >
                <span className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--color-rule)] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-xl font-extrabold tracking-tight">{offer.title}</h3>
                    {offer.flagship && (
                      <span className="text-[10px] uppercase tracking-[0.14em] px-2 py-1 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold">
                        Flagship
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[var(--color-ink-muted)] leading-relaxed max-w-2xl">
                    {offer.bestFor}
                  </p>
                </div>
                <div className="md:text-right text-sm">
                  <p className="font-semibold">{offer.price}</p>
                  {offer.retainer && (
                    <p className="text-[var(--color-ink-muted)] mt-1">{offer.retainer}</p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <Link to="/services" className="text-sm font-semibold text-[var(--color-accent)] hover:underline">
              Full service details →
            </Link>
          </div>
        </div>
      </section>

      {/* Founder strip */}
      <section className="border-b border-[var(--color-rule)]">
        <div className="site-shell py-14 md:py-16 grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
              Who ships it
            </p>
            <h2 className="display-lower text-3xl font-extrabold tracking-tight">
              {SITE.founder.toLowerCase()}
            </h2>
            <p className="mt-2 text-[var(--color-accent)] font-medium">{LINKEDIN_PROFILE.headline}</p>
          </div>
          <div>
            <p className="text-[var(--color-ink-muted)] leading-relaxed">
              LinkedIn reads “Mobile Gaming Apps.” The work is wider: commerce systems, AI automation,
              EdTech delivery leadership, and product MVPs — with games as one deep chapter, not the whole book.
            </p>
            <dl className="mt-6 grid grid-cols-3 gap-4">
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Years</dt>
                <dd className="text-2xl font-extrabold mt-1">{LINKEDIN_PROFILE.stats.yearsExperience}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Shopify</dt>
                <dd className="text-2xl font-extrabold mt-1">{LINKEDIN_PROFILE.stats.shopifyProjects}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">Led</dt>
                <dd className="text-2xl font-extrabold mt-1">{LINKEDIN_PROFILE.stats.teamSizeLed}</dd>
              </div>
            </dl>
            <Link to="/about" className="inline-block mt-6 text-sm font-semibold text-[var(--color-accent)] hover:underline">
              About Adeel →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA plate */}
      <section className="bg-[var(--color-plate)] text-[var(--color-plate-ink)]">
        <div className="site-shell py-14 md:py-20">
          <h2 className="display-lower text-3xl md:text-4xl font-extrabold tracking-tight max-w-2xl">
            tell me what you need shipped
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed opacity-75">
            Scoped call. Fixed proposal when it fits. Limited concurrent clients so delivery stays senior.
          </p>
          <Link
            to="/contact"
            className="inline-flex mt-8 items-center px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
          >
            {SITE.ctaPrimary}
          </Link>
        </div>
      </section>
    </>
  );
}
