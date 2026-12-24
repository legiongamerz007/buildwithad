import { Link } from "react-router-dom";
import { CASE_STUDIES } from "../../data/caseStudies";
import { AlsoBuilt, Closing, DayJobLink, SideProjects, StudyVisual } from "../../components/site/Bits";

export default function Work() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="text-4xl md:text-6xl">Work</h1>
        <p className="mt-6 max-w-xl text-xl text-ink-muted">
          Client projects and products of my own, built outside my day job.
        </p>

        <div className="mt-10 space-y-16 md:mt-14 md:space-y-24">
          {CASE_STUDIES.map((study) => (
            <article key={study.slug} className="study">
              <StudyVisual study={study} />
              <div>
                <h2 className="text-2xl md:text-3xl">{study.title}</h2>
                <p className="mt-1 text-sm text-ink-muted">{study.label}</p>
                <p className="mt-4 text-lg">{study.summary}</p>
                <Link to={`/work/${study.slug}`} className="link mt-5 inline-block font-semibold">
                  More about {study.title}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      <DayJobLink />
      <SideProjects />
      <div className="border-t border-rule">
        <AlsoBuilt />
      </div>
      <Closing />
    </>
  );
}
