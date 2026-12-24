import { Link } from "react-router-dom";
import { ROLES } from "../../data/career";
import { getProject } from "../../data/projects";
import { ButtonLink, Closing, FixLog } from "../../components/site/Bits";
import { MotionButton, Reel, Tile } from "../../components/site/Projects";

const FEATURED = ["interview-savvy", "zagline", "desicoach", "arvo-exam", "mj-optima", "nexabelle-pharma"].map(getProject);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="site-shell">
          <h1 className="hero-title">I lead teams. I still build.</h1>
          <div className="hero-row">
            <p className="max-w-md text-lg md:text-xl">
              I'm Adeel, an engineering manager in Lahore. Ten years of apps, games, stores and AI tools.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/work">See the work</ButtonLink>
              <ButtonLink to="/contact" quiet>
                Get in touch
              </ButtonLink>
            </div>
          </div>
        </div>
        <Reel />
        <div className="site-shell pt-3 text-right">
          <MotionButton />
        </div>
      </section>

      <section className="site-shell section">
        <h2 className="section-title">A few favourites</h2>
        <div className="tiles mt-8">
          {FEATURED.map((p) => (
            <Tile key={p.id} project={p} />
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink to="/work">See everything</ButtonLink>
        </div>
      </section>

      <section className="dark-section">
        <div className="site-shell section">
          <h2 className="section-title max-w-2xl">Your AI-built app works in the demo. Then real people use it.</h2>
          <p className="mt-4 max-w-xl text-lg opacity-80">Four real problems I've fixed for people in exactly that spot.</p>
          <FixLog />
        </div>
      </section>

      <section className="site-shell section">
        <h2 className="section-title">Where I've worked</h2>
        <ol className="mt-6">
          {ROLES.map((r) => (
            <li key={r.role} className="job-row">
              <span className="text-xl font-semibold md:text-2xl">{r.company}</span>
              <span>{r.role}</span>
              <span className="text-ink-muted">{r.short}</span>
            </li>
          ))}
        </ol>
        <Link to="/experience" viewTransition className="link mt-8 inline-block text-lg font-semibold">
          Hiring? Read my experience
        </Link>
      </section>

      <Closing />
    </>
  );
}
