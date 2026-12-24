import { Link } from "react-router-dom";
import { FIXES } from "../../data/siteData";

export function ButtonLink({ to, children, quiet = false }) {
  return (
    <Link to={to} viewTransition className={quiet ? "btn btn-quiet" : "btn"}>
      {children}
    </Link>
  );
}

export function Phone({ src, alt, className = "", eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      width="600"
      height="1304"
      loading={eager ? "eager" : "lazy"}
      className={`phone ${className}`}
    />
  );
}

/** Top of every page. The colour comes from the layout, so it can change with the page. */
export function Band({ title, children }) {
  return (
    <div className="band">
      <div className="site-shell band-inner">
        <h1 className="page-title">{title}</h1>
        {children && <div className="band-text">{children}</div>}
      </div>
    </div>
  );
}

export function FixLog() {
  return (
    <dl className="mt-10">
      {FIXES.map((f) => (
        <div key={f.where} className="fix-row">
          <dt>{f.where}</dt>
          <dd>
            <span className="sr-only">Before: </span>
            <span className="fix-before">{f.before}</span>
          </dd>
          <dd>
            <span className="sr-only">Now: </span>
            <span className="fix-after">{f.after}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Closing({
  title = "Got something stuck?",
  text = "Send it over. I'll tell you honestly if I can help.",
  action = "Write to me",
}) {
  return (
    <section className="closing">
      <div className="site-shell">
        <h2 className="page-title">{title}</h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Link to="/contact" viewTransition className="btn">
            {action}
          </Link>
          <p className="max-w-md text-lg">{text}</p>
        </div>
      </div>
    </section>
  );
}
