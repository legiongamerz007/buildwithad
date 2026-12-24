import { useEffect, useRef } from "react";
import { Link, useViewTransitionState } from "react-router-dom";
import { getProject, hasPage, WHO } from "../../data/projects";
import { toggleMotion, useMotion } from "./motion";

/** A silent clip that only plays while it's on screen. */
export function Clip({ src, poster, className }) {
  const ref = useRef(null);
  const motion = useMotion();

  useEffect(() => {
    const el = ref.current;
    if (!motion) {
      el.pause();
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? el.play().catch(() => {}) : el.pause()),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [motion]);

  return <video ref={ref} src={src} poster={poster} className={className} muted loop playsInline preload="none" />;
}

function Media({ project, eager }) {
  return project.video ? (
    <Clip src={project.video} poster={project.img} />
  ) : (
    <img src={project.img} alt="" loading={eager ? "eager" : "lazy"} />
  );
}

export function MotionButton({ className = "" }) {
  const motion = useMotion();
  return (
    <button type="button" onClick={toggleMotion} className={`motion-btn ${className}`}>
      {motion ? "Pause motion" : "Play motion"}
    </button>
  );
}

const REEL = [
  "zagline", "interview-savvy", "desicoach", "mj-optima", "arrow-painter", "arvo-exam",
  "nexabelle-pharma", "ballast", "meeting-agent", "store-desantis",
].map(getProject);

/** Decorative strip of real work. The same projects are linked further down the page. */
export function Reel() {
  return (
    <div className="reel" aria-hidden="true">
      <div className="reel-track">
        {[0, 1].map((copy) =>
          REEL.map((p) => (
            <div key={`${p.id}-${copy}`} className={p.phone ? "reel-item is-phone" : "reel-item"}>
              <Media project={p} eager={copy === 0} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function Tile({ project, named = false, heading: Heading = "h3" }) {
  const page = hasPage(project.id) ? `/work/${project.id}` : project.href;
  const opening = useViewTransitionState(page ?? "/none");
  const morphs = named || (opening && hasPage(project.id));

  const body = (
    <>
      <div
        className={project.phone ? "tile-media is-phone" : "tile-media"}
        style={{ backgroundColor: project.band, viewTransitionName: morphs ? `p-${project.id}` : undefined }}
      >
        <Media project={project} />
      </div>
      <Heading className="tile-name">
        {project.name}
        {project.url && <span className="tile-out"> ↗</span>}
      </Heading>
      <p className="mt-1">{project.text}</p>
      <p className="mt-1 text-sm text-ink-muted">
        {WHO[project.who]}. {project.status}
      </p>
    </>
  );

  if (project.url)
    return (
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="tile is-link">
        {body}
      </a>
    );
  if (page)
    return (
      <Link to={page} viewTransition className="tile is-link">
        {body}
      </Link>
    );
  return <div className="tile">{body}</div>;
}
