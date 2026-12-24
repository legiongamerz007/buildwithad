import { Link, useParams } from "react-router-dom";
import { getCaseStudy } from "../../data/caseStudies";
import { Closing, FixLog, Phone, StudyVisual } from "../../components/site/Bits";
import NotFound from "./NotFound";

export default function WorkDetail() {
  const study = getCaseStudy(useParams().slug);
  if (!study) return <NotFound />;

  return (
    <>
      <article className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <Link to="/work" className="link text-sm">
          All work
        </Link>
        <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl">{study.title}</h1>
        <p className="mt-6 max-w-2xl text-xl text-ink-muted">{study.summary}</p>
        {study.liveUrl && (
          <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="btn mt-7">
            Open {study.title}
          </a>
        )}

        {(study.image || study.phones) && (
          <div className="mt-12">
            {study.phones ? (
              <div className="visual visual-phones visual-wide">
                {[...study.phones, ...(study.morePhones ?? [])].map((p) => (
                  <Phone key={p.src} {...p} />
                ))}
              </div>
            ) : (
              <StudyVisual study={study} />
            )}
          </div>
        )}

        <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.9fr] md:gap-16">
          <dl className="space-y-5">
            {study.facts.map(([term, detail]) => (
              <div key={term}>
                <dt className="font-semibold">{term}</dt>
                <dd className="text-ink-muted">{detail}</dd>
              </div>
            ))}
          </dl>
          <div className="max-w-2xl space-y-10">
            {study.sections.map((s) => (
              <section key={s.title}>
                <h2 className="text-2xl">{s.title}</h2>
                <p className="mt-3 text-lg text-ink-muted">{s.text}</p>
              </section>
            ))}
          </div>
        </div>

        {study.showFixes && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl">Before and now</h2>
            <FixLog />
          </section>
        )}
      </article>
      <Closing />
    </>
  );
}
