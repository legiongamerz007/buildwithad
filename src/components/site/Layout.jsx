import { Link, NavLink, Outlet } from "react-router-dom";
import { SITE } from "../../data/siteData";

const NAV = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-paper)] text-[var(--color-ink)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-[var(--color-paper)] focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="border-b border-[var(--color-rule)]">
        <div className="site-shell flex items-center justify-between gap-4 py-4 md:py-5">
          <Link to="/" className="group min-w-0">
            <span className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-extrabold tracking-tight lowercase">
              buildwith<span className="text-[var(--color-accent)]">ad</span>
            </span>
            <span className="block text-[10px] md:text-xs tracking-[0.14em] uppercase text-[var(--color-ink-muted)] mt-0.5">
              studio · {SITE.founder}
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `transition-colors ${
                    isActive
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2 bg-[var(--color-accent)] text-[var(--color-paper)] text-sm font-semibold hover:bg-[var(--color-accent-hover)] transition-colors"
            >
              {SITE.ctaPrimary}
            </Link>
          </nav>

          <Link
            to="/contact"
            className="md:hidden inline-flex items-center px-3 py-2 bg-[var(--color-accent)] text-[var(--color-paper)] text-xs font-semibold whitespace-nowrap"
          >
            Book call
          </Link>
        </div>

        <div className="md:hidden border-t border-[var(--color-rule)]">
          <nav className="site-shell flex gap-4 overflow-x-auto py-3 text-sm" aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap ${
                    isActive ? "text-[var(--color-accent)]" : "text-[var(--color-ink-muted)]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" className="flex-grow">
        <Outlet />
      </main>

      <footer className="border-t border-[var(--color-rule)] mt-auto">
        <div className="site-shell py-10 md:py-12 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-[family-name:var(--font-display)] text-lg font-extrabold lowercase tracking-tight">
              buildwith<span className="text-[var(--color-accent)]">ad</span>
            </p>
            <p className="mt-3 text-sm text-[var(--color-ink-muted)] max-w-sm leading-relaxed">
              {SITE.tagline}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)] mb-3">
              Navigate
            </p>
            <ul className="space-y-2 text-sm">
              {[...NAV, { to: "/contact", label: "Contact" }].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-[var(--color-accent)] transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-muted)] mb-3">
              Contact
            </p>
            <ul className="space-y-2 text-sm text-[var(--color-ink-muted)]">
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-[var(--color-accent)]">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--color-accent)]"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                {SITE.location} · remote worldwide
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[var(--color-rule)]">
          <div className="site-shell py-4 flex flex-col sm:flex-row gap-2 sm:justify-between text-xs text-[var(--color-ink-muted)]">
            <span>
              © {new Date().getFullYear()} {SITE.brand} · {SITE.founder}
            </span>
            <span>Productized USD studio · limited concurrent capacity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
