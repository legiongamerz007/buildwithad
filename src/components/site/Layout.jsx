import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SITE } from "../../data/siteData";
import { PAGES } from "../../data/pages";
import { getProject } from "../../data/projects";
import { MotionButton } from "./Projects";

const NAV = [
  { to: "/work", label: "Work" },
  { to: "/experience", label: "Experience" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function usePageMeta(pathname, hash) {
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    document.title = PAGES[path]?.title ?? "Page not found | BuildWithAD";
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === pathname;
  usePageMeta(pathname, hash);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const project = getProject(pathname.match(/^\/work\/([^/]+)/)?.[1]);
  const theme = project ? { "--band": project.band, "--band-ink": project.dark ? "#fff" : undefined } : undefined;

  return (
    <div className="flex min-h-screen flex-col" style={theme}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-shell flex items-center justify-between py-3 md:py-4">
          <Link to="/" viewTransition className="py-2 text-xl font-bold tracking-tight">
            buildwithad
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} viewTransition onClick={() => setOpenAt(null)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" className="flex-grow">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
          <p>
            {SITE.founder}, {SITE.location}
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <li>
              <a href={`mailto:${SITE.email}`} className="link">Email</a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
            </li>
            <li>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            </li>
            <li>
              <MotionButton />
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
