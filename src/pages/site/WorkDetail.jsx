import { Link, useParams } from "react-router-dom";
import { getCaseStudy } from "../../data/caseStudies";
import { getProject } from "../../data/projects";
import { Band, Closing, Phone } from "../../components/site/Bits";
import { Clip } from "../../components/site/Projects";
import NotFound from "./NotFound";

export default function WorkDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);
  if (!study) return <NotFound />;
  const project = getProject(slug);

  return (
    <>
      <Band title={study.title}>
        <p>{study.summary}</p>
        {study.liveUrl && (
          <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-band mt-6">
            Open {study.title}
          </a>
        )}
      </Band>

      <article className="pb-20 md:pb-28">
        <div className="detail-media">
          <div className="site-shell">
            {study.phones ? (
              <div className="phone-row" style={{ viewTransitionName: `p-${slug}` }}>
                {project.video && <Clip src={project.video} poster={project.img} className="phone" />}
                {[...study.phones, ...(study.morePhones ?? [])].slice(0, project.video ? 3 : 4).map((p) => (
                  <Phone key={p.src} {...p} eager />
                ))}
              </div>
            ) : (
              <img
                src={study.image.src}
                alt={study.image.alt}
                width="1200"
                height="750"
                className="detail-img"
                style={{ viewTransitionName: `p-${slug}` }}
              />
            )}
          </div>
        </div>

        <div className="site-shell">
          {study.imageNote && <p className="mt-3 text-sm text-ink-muted">{study.imageNote}</p>}
          <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-[1fr_1.9fr] md:gap-16">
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
                  <p className="mt-3 text-lg">{s.text}</p>
                </section>
              ))}
              <Link to="/work" viewTransition className="link inline-block font-semibold">
                Back to all work
              </Link>
            </div>
          </div>
        </div>
      </article>
      <Closing />
    </>
  );
}
