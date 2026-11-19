import { Link } from "react-router-dom";
import { OFFERS } from "../../data/siteData";

export default function Services() {
  return (
    <div className="site-shell py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-ink-muted)] mb-2">
        Services
      </p>
      <h1 className="display-lower text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl">
        productized offers with price floors
      </h1>
      <p className="mt-4 max-w-2xl text-[var(--color-ink-muted)] leading-relaxed">
        Built for evening/side capacity without racing commodity rates. If your need is outside these lanes,
        say so on the call — EdTech and interactive work are available when the fit is clear.
      </p>

      <div className="mt-12 space-y-10">
        {OFFERS.map((offer) => (
          <article
            key={offer.id}
            className="border border-[var(--color-rule)] bg-[var(--color-paper)] p-6 md:p-10"
          >
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{offer.title}</h2>
              {offer.flagship && (
                <span className="text-[10px] uppercase tracking-[0.14em] px-2 py-1 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold">
                  Flagship
                </span>
              )}
              {offer.selective && (
                <span className="text-[10px] uppercase tracking-[0.14em] px-2 py-1 border border-[var(--color-rule)] text-[var(--color-ink-muted)] font-semibold">
                  Selective
                </span>
              )}
            </div>

            <p className="mt-4 text-[var(--color-ink-muted)] max-w-2xl leading-relaxed">
              <span className="text-[var(--color-ink)] font-medium">Best for: </span>
              {offer.bestFor}
            </p>

            <ul className="mt-6 grid sm:grid-cols-2 gap-3">
              {offer.includes.map((item) => (
                <li
                  key={item}
                  className="text-sm border border-[var(--color-rule)] px-4 py-3 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-6 text-sm border-t border-[var(--color-rule)] pt-6">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                  Starting at
                </p>
                <p className="font-semibold mt-1">{offer.price}</p>
              </div>
              {offer.retainer && (
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    Retainer
                  </p>
                  <p className="font-semibold mt-1">{offer.retainer}</p>
                </div>
              )}
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                  Timeline
                </p>
                <p className="font-semibold mt-1">{offer.timeline}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 p-6 md:p-8 bg-[var(--color-paper-2)] border border-[var(--color-rule)]">
        <h2 className="text-xl font-extrabold tracking-tight">Not a fit?</h2>
        <p className="mt-2 text-[var(--color-ink-muted)] max-w-xl leading-relaxed">
          Local brochure websites under senior ROI, open-ended hourly racing, and commodity Unity gigs are
          deprioritized. If you have a mid-market EdTech or interactive brief with real budget, bring it.
        </p>
        <Link
          to="/contact"
          className="inline-flex mt-5 px-5 py-3 bg-[var(--color-accent)] text-[var(--color-paper)] font-semibold"
        >
          Book a scoped call
        </Link>
      </div>
    </div>
  );
}
