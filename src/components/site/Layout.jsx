import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SITE } from "../../data/siteData";
import { PAGES } from "../../data/pages";

const NAV = [
  { to: "/work", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title = PAGES[path]?.title ?? "Page not found | BuildWithAD";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
}

export default function Layout() {
  usePageMeta();

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>

      <header className="site-shell flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 md:py-6">
        <Link to="/" className="py-2 text-xl font-extrabold tracking-tight">
          buildwith<span className="text-accent">ad</span>
        </Link>
        <nav className="-mx-1.5 flex text-[0.9rem] md:-mx-3 md:text-[0.95rem]" aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-1.5 py-2 md:px-3 ${isActive ? "font-semibold text-accent" : "hover:text-accent"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main id="main" className="flex-grow">
        <Outlet />
      </main>

      <footer className="site-shell flex flex-col gap-4 py-10 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {SITE.founder}, {SITE.location}. Working with people anywhere.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={`mailto:${SITE.email}`} className="link">Email</a>
          </li>
          <li>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </li>
          <li>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
          </li>
        </ul>
      </footer>
    </div>
  );
}
