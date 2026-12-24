import { Link } from "react-router-dom";
import { CASE_STUDIES } from "../../data/caseStudies";
import { AlsoBuilt, Closing, StudyVisual } from "../../components/site/Bits";

const [rescue, ...products] = CASE_STUDIES;

export default function Work() {
  return (
    <>
      <div className="site-shell pb-16 pt-10 md:pb-24 md:pt-16">
        <h1 className="text-4xl md:text-6xl">Work</h1>

        <Link to={`/work/${rescue.slug}`} className="group mt-10 block bg-plate p-7 text-plate-ink md:p-12">
          <h2 className="max-w-2xl text-2xl md:text-4xl">{rescue.title}</h2>
          <p className="mt-2 text-sm opacity-75">{rescue.label}</p>
          <p className="mt-5 max-w-xl text-lg opacity-90">{rescue.summary}</p>
          <span className="mt-6 inline-block font-semibold underline underline-offset-4">Read the story</span>
        </Link>

        <div className="mt-16 space-y-16 md:mt-24 md:space-y-24">
          {products.map((study) => (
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
      <div className="border-t border-rule">
        <AlsoBuilt />
      </div>
      <Closing />
    </>
  );
}
