import { Link } from "react-router-dom";
import { FIXES, STORES } from "../../data/siteData";

export function ButtonLink({ to, children, quiet = false }) {
  return (
    <Link to={to} className={quiet ? "btn btn-quiet" : "btn"}>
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

export function StudyVisual({ study }) {
  if (study.phones) {
    return (
      <div className="visual visual-phones">
        {study.phones.map((p) => (
          <Phone key={p.src} {...p} />
        ))}
      </div>
    );
  }
  if (study.image) {
    return (
      <div className="visual">
        <img src={study.image.src} alt={study.image.alt} width="1200" height="750" loading="lazy" />
      </div>
    );
  }
  return null;
}

export function FixLog() {
  return (
    <dl className="border-t border-ink">
      {FIXES.map((f) => (
        <div key={f.where} className="fix-row">
          <dt className="font-semibold">{f.where}</dt>
          <dd className="text-ink-muted">
            <span className="sr-only">Before: </span>
            {f.before}
          </dd>
          <dd className="fix-after">
            <span className="sr-only">Now: </span>
            {f.after}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AlsoBuilt() {
  return (
    <section id="also" className="site-shell py-16 md:py-24">
      <h2 className="text-3xl md:text-4xl">I've also built</h2>
      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_1.9fr] md:gap-16">
        <div className="space-y-6 text-ink-muted">
          <p>
            <strong className="text-ink">Shopify stores.</strong> More than 24 stores and themes for
            clients in the US, UK and Europe. Three that are open now are shown here.
          </p>
          <p>
            <strong className="text-ink">Games.</strong> Unity titles for clients, and my own puzzle
            and arcade games for web, iOS and Android.
          </p>
          <p>
            <strong className="text-ink">AR and VR.</strong> Mobile AR apps and a VR app, from my
            years as a Unity engineer.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-3">
          {STORES.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="group block">
                <img
                  src={s.image}
                  alt=""
                  width="1200"
                  height="750"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
                <span className="mt-3 block font-semibold group-hover:text-accent">{s.name}</span>
                <span className="block text-sm text-ink-muted">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="bg-plate text-plate-ink">
      <div className="site-shell py-16 md:py-24">
        <h2 className="max-w-2xl text-3xl md:text-5xl">What's the one bug you keep avoiding?</h2>
        <p className="mt-5 max-w-lg text-lg opacity-80">
          Send it over. I'll tell you honestly whether I can help, even if the answer is no.
        </p>
        <Link to="/contact" className="btn btn-light mt-8">
          Tell me about it
        </Link>
      </div>
    </section>
  );
}
