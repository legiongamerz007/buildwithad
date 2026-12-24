import { Link } from "react-router-dom";
import { SERVICES } from "../../data/siteData";
import { CASE_STUDIES } from "../../data/caseStudies";
import { AlsoBuilt, ButtonLink, Closing, FixLog, Phone, StudyVisual } from "../../components/site/Bits";

const products = CASE_STUDIES.filter((c) => c.slug !== "ai-app-rescue");
const [clientApp, coachApp] = CASE_STUDIES.find((c) => c.slug === "desicoach").phones;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="site-shell grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
          <div className="py-10 md:py-16 lg:py-24">
            <h1 className="text-[clamp(2.3rem,5.4vw,4.2rem)]">
              Your AI-built app works in the demo.{" "}
              <span className="block text-accent">I get it ready for real users.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-muted md:text-xl">
              I'm Adeel, an engineer in Lahore. I fix, finish and launch web, iOS and Android apps for
              founders and small teams.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to="/contact">Tell me what's broken</ButtonLink>
              <ButtonLink to="/work" quiet>
                See my work
              </ButtonLink>
            </div>
          </div>
          <div className="hero-phones">
            <Phone {...coachApp} eager />
            <Phone {...clientApp} eager />
          </div>
        </div>
      </section>

      <section className="site-shell py-16 md:py-24">
        <h2 className="max-w-2xl text-3xl md:text-4xl">What the demo didn't show</h2>
        <p className="mt-4 max-w-xl text-lg text-ink-muted">
          Four real problems from one AI-built app I worked on this autumn, and how each one behaves now.
        </p>
        <div className="mt-10">
          <FixLog />
        </div>
        <Link to="/work/ai-app-rescue" className="link mt-6 inline-block font-semibold">
          Read how that project went
        </Link>
      </section>

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="site-shell">
          <h2 className="text-3xl md:text-4xl">Things I've built from scratch</h2>
          <div className="mt-10 space-y-16 md:space-y-24">
            {products.map((study) => (
              <article key={study.slug} className="study">
                <StudyVisual study={study} />
                <div>
                  <h3 className="text-2xl md:text-3xl">{study.title}</h3>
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
      </section>

      <section className="site-shell py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl">How I can help</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.id}>
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-3 text-ink-muted">{s.summary}</p>
            </div>
          ))}
        </div>
        <Link to="/services" className="link mt-8 inline-block font-semibold">
          What's included and how it works
        </Link>
      </section>

      <div className="border-t border-rule">
        <AlsoBuilt />
      </div>
      <Closing />
    </>
  );
}
