import { Link } from "react-router-dom";
import { SERVICES } from "../../data/siteData";
import { CASE_STUDIES } from "../../data/caseStudies";
import { AlsoBuilt, ButtonLink, Closing, FixLog, Phone, StudyVisual } from "../../components/site/Bits";

const featured = CASE_STUDIES.slice(0, 4);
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
              I'm Adeel, an engineering manager in Lahore who still builds. I lead teams, clear what's
              stuck, and get web and mobile apps launched.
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
          Four real problems I've fixed in apps that looked finished, and how each one behaves now.
        </p>
        <div className="mt-10">
          <FixLog />
        </div>
      </section>

      <section className="bg-plate text-plate-ink">
        <div className="site-shell grid gap-6 py-16 md:grid-cols-2 md:gap-16 md:py-24">
          <h2 className="text-3xl md:text-4xl">I lead the team, and I can still fix the bug</h2>
          <div className="space-y-4 text-lg opacity-90">
            <p>
              About ten years in software, as a developer, technical project manager and engineering
              manager. I plan the work, make the technical calls and look after the people doing it.
            </p>
            <p>When something gets stuck, I don't just ask for an update. I open the code and help.</p>
            <Link to="/experience" className="inline-block font-semibold underline underline-offset-4">
              Hiring? See my experience
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-16 md:py-24">
        <div className="site-shell">
          <h2 className="text-3xl md:text-4xl">Recent work</h2>
          <div className="mt-10 space-y-16 md:space-y-24">
            {featured.map((study) => (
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
          <Link to="/work" className="link mt-14 inline-block font-semibold">
            See all my work, including AI agents and experiments
          </Link>
        </div>
      </section>

      <section className="site-shell py-16 md:py-24">
        <h2 className="text-3xl md:text-4xl">How I can help</h2>
        <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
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
